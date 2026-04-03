# TaskFlow — Task Management System

A full-stack task management application built as a software engineering assessment.
Demonstrates clean architecture with a **Node.js + TypeScript** backend and a **Next.js** web frontend.

![TaskFlow Dashboard](./docs/dashboard.png)

---

## 🏗️ Architecture

```
task-management-system/
├── backend/        # Node.js + TypeScript + Prisma + SQLite
└── frontend/       # Next.js 16 + TypeScript + Zustand
```

## ✨ Features

### Backend REST API
- **JWT Authentication** — Access token (15m) + Refresh token (7d) with rotation
- **Password Security** — bcrypt hashing with 12 salt rounds
- **Task CRUD** — Create, Read, Update, Delete with ownership checks
- **Smart Filtering** — Paginate, filter by status/priority, search by title
- **Rate Limiting** — 20 req/15min on auth routes, 200 req/15min general
- **Validation** — Joi schemas on all inputs, proper HTTP status codes

### Frontend Web App
- **Dark glassmorphism UI** — modern, premium design with Inter font
- **Auth flow** — Login/Register with Zod validation + persistent session
- **Silent token refresh** — Axios interceptor auto-refreshes expired tokens
- **Real-time filters** — Debounced search, status/priority dropdowns
- **Task board** — Cards with badges, hover actions, status toggle cycle
- **Modals & toasts** — Create/edit modal, confirm delete dialog, notifications
- **Pagination** with meta info

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### 1. Backend Setup

```bash
cd backend
cp .env.example .env          # copy env template
npm install
npx prisma migrate dev        # create SQLite DB + run migrations
node prisma/seed.js           # seed demo data
npm run dev                   # starts on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.local.example .env.local   # set NEXT_PUBLIC_API_URL
npm install
npm run dev                        # starts on http://localhost:3000
```

### Demo Credentials
```
Email:    demo@taskmanager.com
Password: Demo@1234
```

---

## 📡 API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login + get tokens |
| POST | `/api/auth/refresh` | Rotate refresh token |
| POST | `/api/auth/logout` | Revoke refresh token |
| GET  | `/api/auth/me` | Get current user |

### Tasks (all require `Authorization: Bearer <token>`)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/tasks` | List tasks (paginate, filter, search) |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks/:id` | Get single task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| POST | `/api/tasks/:id/toggle` | Toggle status |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend runtime | Node.js + TypeScript |
| Web framework | Express.js |
| ORM | Prisma |
| Database | SQLite (dev) |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Validation | Joi |
| Frontend | Next.js 16 (App Router) |
| State management | Zustand |
| HTTP client | Axios (with interceptors) |
| Forms | React Hook Form + Zod |
| Notifications | react-hot-toast |

---

## 📁 Backend Structure

```
backend/src/
├── config/          # env config, Prisma client
├── controllers/     # request handlers (thin layer)
├── middlewares/     # auth, validation, error handler
├── routes/          # Express routers
├── services/        # business logic
├── types/           # shared TypeScript types
├── utils/           # ApiError, ApiResponse, jwt, password, asyncHandler
└── validators/      # Joi schemas
```

---

## 🔐 Security Notes

- `.env` is gitignored — never commit secrets
- Refresh tokens are stored in DB and rotated on each use
- All task routes verify resource ownership (userId check)
- Helmet + CORS + rate limiting on every route
