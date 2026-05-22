# 🍛 MessMate — Hostel Food Review Platform

A production-ready, full-stack MERN application for hostel students to rate meals, track hygiene, report complaints, and vote on weekly menus. Built with modern scalable architecture and clean industry-level coding practices.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## ✨ Features

### 🍽️ Daily Food Reviews
- Rate breakfast, lunch, dinner (1–5 stars)
- Written reviews with optional photo URLs
- Real-time review feed via Socket.IO
- One review per student per meal per day

### 🧹 Hygiene Score
- Rate hygiene out of 10
- Color-coded badges (Red <5, Yellow 5–7, Green >7)
- Weekly trend chart with Recharts
- Real-time score updates

### 📢 Complaint Management
- Category-based complaints with descriptions
- Upvote system for popular issues
- Status tracking: Pending → In Review → Resolved
- Admin complaint management dashboard

### 📋 Weekly Menu Voting
- Vote thumbs up/down on menu items
- Students' Choice badge for top items
- Saturday voting deadline countdown
- Live vote updates

### 🔐 Authentication
- JWT in httpOnly cookies
- Google OAuth (Passport.js)
- Role-based access (Student/Admin)
- Protected routes

### 🌙 Dark Mode
- Full dark mode support
- Theme toggle with localStorage persistence
- System preference detection

---

## 🏗️ Architecture

```
messmate/
├── server/                 # Express + TypeScript Backend
│   └── src/
│       ├── config/         # DB, env, passport config
│       ├── controllers/    # Route handlers
│       ├── middleware/      # Auth, error, validation, rate limiting
│       ├── models/         # Mongoose schemas
│       ├── routes/         # API route definitions
│       ├── services/       # Business logic layer
│       ├── socket/         # Socket.IO setup
│       ├── validators/     # express-validator rules
│       ├── utils/          # ApiError, ApiResponse, JWT, async handler
│       ├── constants/      # App constants
│       ├── types/          # TypeScript interfaces
│       ├── seed/           # Database seeder
│       ├── app.ts          # Express app setup
│       └── server.ts       # Server entry point
│
├── client/                 # React + Vite Frontend
│   └── src/
│       ├── components/     # UI, layout, and feature components
│       ├── pages/          # Route pages
│       ├── context/        # Auth, Theme, Socket providers
│       ├── hooks/          # Custom hooks
│       ├── services/api/   # Axios API services
│       ├── layouts/        # Main, Auth, Admin layouts
│       ├── routes/         # Router config + guards
│       ├── types/          # TypeScript types
│       ├── constants/      # App constants
│       └── utils/          # Helper functions
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Git

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/messmate.git
cd messmate

# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install
```

### 2. Environment Setup

```bash
# Backend
cp server/.env.example server/.env
# Edit server/.env with your MongoDB URI and secrets

# Frontend
cp client/.env.example client/.env
```

### 3. Seed Database

```bash
cd server
npm run seed
```

This creates:
- 1 Admin (admin@messmate.com / Admin@123456)
- 10 Students (student1@messmate.com / password123)
- 7 days of reviews, complaints, menu items, and hygiene scores

### 4. Run Development

```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend
cd client && npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |
| GET | `/api/auth/google` | Google OAuth |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reviews` | Create review |
| GET | `/api/reviews` | Get reviews (paginated) |
| GET | `/api/reviews/today` | Today's reviews |
| GET | `/api/reviews/stats` | Rating statistics |

### Complaints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/complaints` | Create complaint |
| GET | `/api/complaints` | Get complaints |
| PATCH | `/api/complaints/:id/status` | Update status (admin) |
| POST | `/api/complaints/:id/upvote` | Toggle upvote |

### Menu
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | Get weekly menu |
| POST | `/api/menu` | Create menu item (admin) |
| POST | `/api/menu/:id/vote` | Vote on item |
| GET | `/api/menu/students-choice` | Top voted items |

### Hygiene
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/hygiene` | Submit score |
| GET | `/api/hygiene/today` | Today's average |
| GET | `/api/hygiene/weekly` | Weekly trend |

---

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy dist/ to Vercel
```

### Backend (Render)
```bash
cd server
npm run build
# Deploy with start command: node dist/server.js
```

Set environment variables on both platforms.

---

## 🛡️ Security

- Helmet.js HTTP headers
- Rate limiting (100 req/15min general, 20 req/15min auth)
- JWT httpOnly secure cookies
- Input validation (express-validator + Zod)
- Password hashing (bcrypt, 12 rounds)
- CORS configuration
- MongoDB injection prevention

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB, Mongoose |
| Auth | JWT, Passport.js, bcrypt |
| Realtime | Socket.IO |
| Validation | Zod, express-validator |
| Charts | Recharts |
| Animation | Framer Motion |
| Icons | Lucide React |

---

## 📄 License

MIT License — built for learning, portfolios, and placements.
