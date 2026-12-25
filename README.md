# Dynamic University — Student Registration & Campus ERP

A full-stack **Student Registration & Campus ERP System** for **Dynamic University** (Guindy, Chennai, Tamil Nadu — TNEA Code: `24242`), built with **React 19**, **Node.js**, **Express.js**, and **MySQL (TiDB Cloud)**.

> **Author:** [Kabilesh M](https://github.com/kabilesh21)

---

## Screenshots

### Dynamic University Landing Page
![Dynamic University Landing](docs/screenshots/university-landing.jpg)

### Student & Admin Sign-In Portal
![Login Modal](docs/screenshots/login-modal.jpg)

### Student Dashboard (Newsletter Slider, Quick Hub & Today's Timetable)
![Student Dashboard](docs/screenshots/student-dashboard.jpg)

### Department-Isolated Courses & Semester Catalog
![Courses Catalog](docs/screenshots/courses-catalog.jpg)

### Alerts & Announcements
![Notifications Alerts](docs/screenshots/notifications-alerts.jpg)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19, Vite, Lucide React, Custom CSS3 Glassmorphism |
| **Backend** | Node.js, Express.js, CORS, Dotenv |
| **Database** | MySQL / TiDB Cloud (`mysql2/promise` with TLS) |
| **Deployment** | Vercel (Static SPA + Serverless Functions in `api/index.js`) |

---

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API server and TiDB/MySQL database connectivity |
| `GET` | `/api/students` | Retrieve all students (supports `?search=`, `?department=`, `?status=`) |
| `GET` | `/api/students/:id` | Retrieve a single student by numeric `id` or `studentId` |
| `POST` | `/api/students` | Register a new student with server-side validation |
| `PUT` | `/api/students/:id` | Update an existing student record |
| `DELETE` | `/api/students/:id` | Delete a student record |

---

## Project Structure

```text
Student-Registration-Management-App/
├── api/
│   └── index.js                # Vercel serverless entry point
├── docs/
│   └── screenshots/            # Application screenshots
├── server/
│   ├── sql/
│   │   └── schema.sql          # MySQL / TiDB table schema & seed data
│   └── src/
│       ├── config/db.js        # MySQL / TiDB Cloud pool & auto-initializer
│       ├── controllers/        # Express CRUD controllers
│       ├── db/initDb.js        # CLI DB init & seed script
│       ├── middleware/         # 404 & centralized error handlers
│       ├── routes/             # REST route definitions
│       ├── utils/              # Payload validation & row mappers
│       ├── app.js              # Express app factory
│       └── server.js           # Local HTTP server entry point
├── src/
│   ├── components/             # Modular React UI components
│   ├── data/                   # Option constants & starter seed data
│   ├── services/               # Frontend REST API client
│   ├── utils/                  # Client-side validation helpers
│   ├── App.jsx                 # Root application state & routing
│   └── index.css               # Frosted mint theme & responsive styles
├── vercel.json                 # Vercel SPA & /api rewrite config
└── vite.config.js              # Vite config with local /api proxy
```

---

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   npm install --prefix server
   ```

2. **Configure environment variables**
   Copy `server/.env.example` to `server/.env` and add your TiDB Cloud or MySQL credentials:
   ```env
   PORT=5000
   CORS_ORIGIN=http://localhost:5173
   DB_HOST=your-tidb-host.tidbcloud.com
   DB_PORT=4000
   DB_USER=your-tidb-user
   DB_PASSWORD=your-tidb-password
   DB_NAME=student_management
   DB_SSL=true
   ```

3. **Initialize & seed the database**
   ```bash
   npm --prefix server run init-db -- --seed
   ```

4. **Run backend and frontend**
   ```bash
   # Terminal 1 — Express API (http://localhost:5000)
   npm run server:dev

   # Terminal 2 — React + Vite (http://localhost:5173)
   npm run dev
   ```

---

## Deploying to Vercel

1. In **TiDB Cloud** (**Security → IP Access List**), allow `0.0.0.0/0` for serverless connectivity.
2. Import this repository into **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Add `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_SSL=true` under **Project Settings → Environment Variables**.
4. Deploy — Vercel serves both the React frontend and `/api/*` serverless endpoints on the same domain.
