# SkillForge - Full Stack Application

A modern full-stack application with React frontend and Express + MongoDB backend.

## 🎯 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (v6+)

### Setup

1. Install dependencies:
```sh
npm install
```

2. Configure environment:
```sh
# Copy example env file
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
```

3. Start MongoDB (if running locally):
```sh
mongod --dbpath "C:\data\db"
```

4. Run the application:
```sh
# Start both frontend and backend
npm run dev:all

# Or run separately:
npm run dev        # Frontend only (http://localhost:5173)
npm run dev:server # Backend only (http://localhost:3001)
```

## 📚 Full Documentation

See [SETUP.md](./SETUP.md) for complete documentation including:
- Architecture overview
- API endpoints
- Database schema
- Authentication details
- Troubleshooting guide

## 🏗️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite
- Shadcn/ui + Tailwind CSS
- TanStack Query
- React Router
- **TensorFlow.js + BlazeFace** (AI-powered proctoring)

### Backend
- Express + Node.js
- MongoDB
- JWT Authentication
- RESTful API

### Proctoring Features 🔐
- ✅ Real-time video/audio monitoring
- ✅ AI face detection (multiple person detection)
- ✅ Tab switch detection
- ✅ Sound/noise detection
- ✅ Fullscreen lock
- ✅ Tab close prevention
- ✅ Violations logging & analytics

See [PROCTORING.md](./PROCTORING.md) for complete documentation.

## 📁 Project Structure

```
├── src/              # Frontend code
│   ├── components/   # React components
│   ├── pages/        # Page components
│   └── integrations/ # API client
├── server/           # Backend code
│   ├── routes/       # API routes
│   └── config/       # Database config
└── package.json      # Dependencies
```

## 🔐 Environment Variables

Required variables in `.env`:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT tokens
- `VITE_API_URL` - Backend API URL (default: http://localhost:3001/api)
- `PORT` - Backend port (default: 3001)

## 🚀 Deployment

### Frontend
```sh
npm run build
# Deploy the dist/ folder to your hosting service
```

### Backend
Deploy the server/ folder and ensure:
- MongoDB connection is configured
- Environment variables are set
- Node.js runtime is available

---

## Original Lovable Project Info

**URL**: https://lovable.dev/projects/fd18448e-4059-40bf-bfe9-4cfe2908fd2f

This project was originally created with Lovable and has been migrated from Supabase to MongoDB.

