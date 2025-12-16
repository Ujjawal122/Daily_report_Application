# 📊 Work Tracking & Daily Report System

A **role-based work tracking platform** built with **Next.js (App Router)**, **TypeScript**, and **MongoDB Atlas** that helps companies assign work, track daily progress, and monitor team productivity in real time.

---

## 🚀 Features

### 🔐 Authentication & Security
- JWT-based authentication
- HTTP-only cookies
- Email verification (OTP)
- Password hashing with bcrypt
- Middleware-protected routes
- Role-based access control (RBAC)

### 👥 Role-Based Dashboards

#### 👑 Company Admin
- Create and manage teams
- Assign Team Heads
- Monitor overall productivity
- View pending and completed reports

#### 🧑‍✈️ Team Head
- Assign tasks to developers
- Track team progress
- Review daily reports
- Manage task lifecycle

#### 👨‍💻 Developer
- View assigned tasks
- Submit daily work reports
- Update task progress
- Track deadlines and blockers

---

## 🧭 Workflow

1. **Admin** creates teams and assigns Team Heads  
2. **Team Head** creates tasks and assigns them to Developers  
3. **Developer** submits daily progress reports  
4. **Admin & Team Head** monitor work progress and productivity  

---

## 🎨 UI & UX
- Modern glassmorphism UI
- Fully responsive (mobile + desktop)
- Smooth animations using Framer Motion
- Clean dashboards built with shadcn/ui
- Consistent theme using brand color `#1c2c4c`

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Framer Motion
- shadcn/ui
- Lucide Icons

### Backend
- Next.js API Routes
- JWT Authentication
- Middleware-based route protection

### Database
- MongoDB Atlas
- Mongoose ODM

---



```bash
src/
├─ app/
│  ├─ pages/
│  │  └─ dashboard/
│  │     ├─ admin/
│  │     ├─ team-head/
│  │     ├─ developer/
│  │     └─ layout.tsx
│  ├─ api/
│  │  ├─ auth/
│  │  └─ dashboard/
│
├─ components/
│  ├─ dashboard/
│  └─ ui/
│
├─ models/
├─ lib/
└─ middleware.ts
