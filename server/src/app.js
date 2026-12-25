import cors from 'cors';
import express from 'express';
import { checkDatabaseHealth } from './config/db.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || '*',
    }),
  );
  app.use(express.json());

  app.get('/', (_req, res) => {
    res.json({
      service: 'EduMint Student Management REST API',
      status: 'running',
      endpoints: {
        health: 'GET /api/health',
        listStudents: 'GET /api/students',
        getStudent: 'GET /api/students/:id',
        registerStudent: 'POST /api/students',
        updateStudent: 'PUT /api/students/:id',
        deleteStudent: 'DELETE /api/students/:id',
      },
    });
  });

  app.get('/api/health', async (_req, res) => {
    try {
      const dbHealth = await checkDatabaseHealth();
      const httpStatus = dbHealth.ok ? 200 : 503;
      return res.status(httpStatus).json({
        success: dbHealth.ok,
        server: 'ok',
        database: dbHealth.status,
      });
    } catch (err) {
      return res.status(503).json({
        success: false,
        server: 'ok',
        database: 'error',
        message: err.message,
      });
    }
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/students', studentRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
