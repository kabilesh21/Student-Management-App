import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const CREATE_STUDENTS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS students (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id VARCHAR(20) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  department VARCHAR(100) NOT NULL,
  academic_year VARCHAR(30) NOT NULL,
  gpa DECIMAL(3, 2) NOT NULL,
  enrollment_date DATE NOT NULL,
  status ENUM('Active', 'On Leave', 'Graduated') NOT NULL DEFAULT 'Active',
  address VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_students_student_id (student_id),
  UNIQUE KEY uq_students_email (email),
  INDEX idx_students_department (department),
  INDEX idx_students_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
`;

function buildSslConfig(host = '') {
  const sslEnabled =
    process.env.DB_SSL === 'true' ||
    host.includes('tidbcloud.com') ||
    Boolean(process.env.DB_SSL_CA);

  if (!sslEnabled) {
    return undefined;
  }

  const ssl = {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true,
  };

  if (process.env.DB_SSL_CA) {
    const caPath = path.resolve(process.cwd(), process.env.DB_SSL_CA);
    ssl.ca = fs.readFileSync(caPath, 'utf8');
  }

  return ssl;
}

export function getDbConfig() {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== '') {
    const parsed = new URL(process.env.DATABASE_URL.trim());
    const dbName =
      parsed.pathname.replace(/^\//, '') ||
      process.env.DB_NAME ||
      'student_management';

    return {
      host: parsed.hostname,
      port: Number(parsed.port) || 4000,
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: dbName,
      ssl: buildSslConfig(parsed.hostname),
    };
  }

  const host = (process.env.DB_HOST || '').trim();
  const port = Number(process.env.DB_PORT) || 4000;
  const user = (process.env.DB_USER || '').trim();
  const password = process.env.DB_PASSWORD || '';
  const database = (process.env.DB_NAME || 'student_management').trim();

  return {
    host,
    port,
    user,
    password,
    database,
    ssl: buildSslConfig(host),
  };
}

export function isDatabaseConfigured() {
  const cfg = getDbConfig();
  return Boolean(cfg.host && cfg.user);
}

let pool = null;

export function getPool() {
  if (pool) return pool;

  const cfg = getDbConfig();
  if (!cfg.host || !cfg.user) {
    throw new Error(
      'Database credentials are not configured yet. Add DATABASE_URL or DB_HOST/DB_USER/DB_PASSWORD in server/.env.',
    );
  }

  pool = mysql.createPool({
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    database: cfg.database,
    ssl: cfg.ssl,
    connectTimeout: 30000,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
  });

  return pool;
}

/**
 * Ensures the target database and `students` table exist on startup or CLI init.
 */
export async function initializeDatabase() {
  const cfg = getDbConfig();
  if (!cfg.host || !cfg.user) {
    return { initialized: false, reason: 'missing_credentials' };
  }

  // Create database if permitted by the TiDB/MySQL user
  const adminConnection = await mysql.createConnection({
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    ssl: cfg.ssl,
    connectTimeout: 30000,
  });

  try {
    const safeDbName = cfg.database.replace(/`/g, '');
    await adminConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${safeDbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
    );
  } catch (err) {
    // Scoped cloud users may not have CREATE DATABASE privilege if DB already exists
    if (err.code !== 'ER_DBACCESS_DENIED_ERROR' && err.code !== 'ER_ACCESS_DENIED_ERROR') {
      throw err;
    }
  } finally {
    await adminConnection.end();
  }

  const dbPool = getPool();
  await dbPool.query(CREATE_STUDENTS_TABLE_SQL);

  // Ensure optional password column exists for student self-signup
  try {
    const [cols] = await dbPool.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'students' AND COLUMN_NAME = 'password'`,
      [cfg.database],
    );
    if (cols.length === 0) {
      await dbPool.query(
        `ALTER TABLE students ADD COLUMN password VARCHAR(255) NOT NULL DEFAULT 'student123'`,
      );
    }
  } catch (err) {
    console.warn('[DB] Could not verify password column:', err.message);
  }

  return { initialized: true, database: cfg.database, host: cfg.host };
}

export async function checkDatabaseHealth() {
  if (!isDatabaseConfigured()) {
    return { ok: false, status: 'unconfigured' };
  }
  const dbPool = getPool();
  await dbPool.query('SELECT 1');
  return { ok: true, status: 'connected' };
}
