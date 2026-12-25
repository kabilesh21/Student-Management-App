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
