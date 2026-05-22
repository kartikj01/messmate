# 🍽️ MessMate — Hostel Food Management Platform

A full-stack **MERN** application for hostel students to rate meals, file complaints, vote on menus, and track hygiene — with a powerful admin dashboard.

![MessMate](https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

---

## ✨ Features

### 👨‍🎓 Student
- ⭐ **Rate Meals** — Review breakfast, lunch & dinner with star ratings
- 📢 **File Complaints** — Submit and upvote complaints by category
- 🗳️ **Vote on Menu** — Thumbs up/down on weekly dishes
- 🧼 **Rate Hygiene** — Submit daily hygiene scores (1–10)
- 🌙 **Dark / Light Mode** — Theme toggle

### 🔧 Admin
- 📊 **Dashboard** — Live stats: avg rating, hygiene score, open complaints
- 📋 **Complaint Management** — Update status: Pending → In Review → Resolved
- 🍛 **Menu Management** — Add & remove weekly menu items per meal/day
- 🔒 **Role-based Access** — Students cannot access admin pages

### ⚡ Technical
- 🔄 **Real-time Updates** — Socket.IO for live vote & complaint sync
- 🔐 **JWT Auth** — Bearer token + HttpOnly cookie dual auth
- 📱 **Responsive** — Works on mobile, tablet, desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite, TailwindCSS |
| **Backend** | Node.js, Express, TypeScript |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT + bcryptjs |
| **Real-time** | Socket.IO |
| **UI** | Framer Motion, Recharts, Lucide Icons |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/kartikj01/messmate.git
cd messmate

# 2. Setup Backend
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev

# 3. Setup Frontend (new terminal)
cd client
cp .env.example .env
npm install
npm run dev
```

### Environment Variables

**`server/.env`**
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/messmate
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**`client/.env`**
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@messmate.com | Admin@123456 |
| **Student** | student1@messmate.com | password123 |

---

## 📁 Project Structure

```
messmate/
├── client/                 # React frontend
│   └── src/
│       ├── pages/          # Home, Reviews, Complaints, Menu, Hygiene, Admin
│       ├── components/     # UI components
│       ├── context/        # Auth, Theme, Socket contexts
│       ├── services/api/   # Axios API calls
│       └── hooks/          # Custom React hooks
│
└── server/                 # Express backend
    └── src/
        ├── controllers/    # Route handlers
        ├── models/         # Mongoose models
        ├── routes/         # API routes
        ├── middleware/     # Auth, validation, rate limiter
        ├── services/       # Business logic
        └── utils/          # JWT, ApiError, ApiResponse
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/reviews` | Get all reviews |
| POST | `/api/reviews` | Submit a review |
| GET | `/api/complaints` | Get all complaints |
| POST | `/api/complaints` | File a complaint |
| PATCH | `/api/complaints/:id/status` | Update status (admin) |
| GET | `/api/menu` | Get weekly menu |
| POST | `/api/menu` | Add menu item (admin) |
| DELETE | `/api/menu/:id` | Remove menu item (admin) |
| POST | `/api/menu/:id/vote` | Vote on a dish |
| GET | `/api/hygiene` | Get hygiene scores |
| POST | `/api/hygiene` | Submit hygiene score |

---

## 👨‍💻 Author

**Kartik Jindal** — [@kartikj01](https://github.com/kartikj01)

---

## 📄 License

MIT License — feel free to use this project for learning or personal use.
