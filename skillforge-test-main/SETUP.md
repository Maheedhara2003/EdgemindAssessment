# SkillForge - React + Vite + MongoDB Application

A modern full-stack application built with React (frontend) and Express + MongoDB (backend).

## 🏗️ Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: Shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js with Express
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens) with bcryptjs
- **API Structure**: RESTful API

## 📁 Project Structure

```
skillforge-test-main/
├── src/                          # Frontend source code
│   ├── components/               # React components
│   │   └── ui/                   # Shadcn UI components
│   ├── hooks/                    # Custom React hooks
│   ├── integrations/
│   │   └── mongodb/              # MongoDB client for frontend API calls
│   │       ├── client.ts         # API client wrapper
│   │       └── types.ts          # TypeScript type definitions
│   ├── lib/                      # Utility functions
│   ├── pages/                    # Page components
│   │   ├── Index.tsx             # Landing page
│   │   ├── Auth.tsx              # Authentication page
│   │   ├── AdminDashboard.tsx    # Admin dashboard
│   │   ├── TestInterface.tsx     # Test interface
│   │   └── NotFound.tsx          # 404 page
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # App entry point
│
├── server/                       # Backend source code
│   ├── config/
│   │   └── database.js           # MongoDB connection setup
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── users.js              # User management routes
│   │   ├── questions.js          # Question management routes
│   │   └── tests.js              # Test results routes
│   └── index.js                  # Express server entry point
│
├── public/                       # Static assets
├── .env                          # Environment variables (not in git)
├── .env.example                  # Example environment variables
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (v6 or higher)
  - Local installation, or
  - MongoDB Atlas (cloud database)
- **npm** or **bun** package manager

### Installation

1. **Clone the repository**
   ```powershell
   git clone <repository-url>
   cd skillforge-test-main
   ```

2. **Install dependencies**
   ```powershell
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**
   ```powershell
   # Copy the example env file
   Copy-Item .env.example .env
   
   # Edit .env and update the values
   notepad .env
   ```

   Update these values in `.env`:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A random secret string for JWT tokens

4. **Start MongoDB** (if running locally)
   ```powershell
   # Start MongoDB service
   net start MongoDB
   
   # Or if using mongod directly
   mongod --dbpath "C:\data\db"
   ```

### Running the Application

#### Option 1: Run Both Frontend and Backend Together
```powershell
npm run dev:all
```
This will start:
- Frontend dev server on `http://localhost:5173`
- Backend API server on `http://localhost:3001`

#### Option 2: Run Separately

**Terminal 1 - Frontend:**
```powershell
npm run dev
```

**Terminal 2 - Backend:**
```powershell
npm run dev:server
```

### Building for Production

```powershell
# Build the frontend
npm run build

# The built files will be in the dist/ folder
```

## 🔌 API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user
- `POST /api/auth/signout` - Logout user
- `GET /api/auth/session` - Get current user session

### Users (`/api/users`)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Questions (`/api/questions`)
- `GET /api/questions` - Get all questions
- `GET /api/questions/:id` - Get question by ID
- `POST /api/questions` - Create new question
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question

### Tests (`/api/tests`)
- `GET /api/tests` - Get all test results
- `GET /api/tests/user/:userId` - Get test results for a user
- `POST /api/tests` - Submit test result
- `DELETE /api/tests/:id` - Delete test result

### Health Check
- `GET /api/health` - Server health check

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. User signs up or signs in
2. Server returns a JWT token
3. Frontend stores token (in memory or localStorage)
4. Frontend includes token in Authorization header for authenticated requests
5. Backend verifies token for protected routes

Example usage in frontend:
```typescript
import { auth } from '@/integrations/mongodb/client';

// Sign up
const { data, error } = await auth.signUp('user@example.com', 'password123');

// Sign in
const { data, error } = await auth.signIn('user@example.com', 'password123');

// Get session
const { data, error } = await auth.getSession();
```

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  name: String,
  role: String ('user' | 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### Questions Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  category: String,
  difficulty: String ('easy' | 'medium' | 'hard'),
  options: Array,
  correctAnswer: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Test Results Collection
```javascript
{
  _id: ObjectId,
  userId: String,
  score: Number,
  answers: Array,
  questionsAttempted: Number,
  completedAt: Date
}
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start frontend dev server (Vite)
- `npm run dev:server` - Start backend server (Express)
- `npm run dev:all` - Start both frontend and backend concurrently
- `npm run build` - Build frontend for production
- `npm run build:dev` - Build frontend in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Tech Stack Details

#### Frontend Dependencies
- React 18 - UI framework
- TypeScript - Type safety
- Vite - Fast build tool
- React Router - Routing
- TanStack Query - Server state management
- Axios - HTTP client
- Shadcn/ui - UI component library
- Tailwind CSS - Utility-first CSS
- Radix UI - Unstyled accessible components
- Lucide React - Icon library

#### Backend Dependencies
- Express - Web framework
- MongoDB - Database driver
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- cors - CORS middleware
- dotenv - Environment variables

## 🔄 Migration from Supabase

This application was migrated from Supabase to MongoDB. Key changes:

1. **Removed**: Supabase client and configuration
2. **Added**: Express backend server with MongoDB
3. **Replaced**: Direct Supabase calls with API calls to Express backend
4. **New**: RESTful API endpoints for all operations
5. **Authentication**: Custom JWT implementation instead of Supabase Auth

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Frontend API base URL | `http://localhost:3001/api` |
| `PORT` | Backend server port | `3001` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/skillforge` |
| `JWT_SECRET` | Secret key for JWT tokens | (required) |

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `net start MongoDB`
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

### Port Already in Use
```powershell
# Find process using port 3001
netstat -ano | findstr :3001

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### CORS Errors
- Backend has CORS enabled for all origins in development
- For production, configure specific origins in `server/index.js`

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Express Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Shadcn/ui Documentation](https://ui.shadcn.com)

## 📄 License

This project is private and proprietary.
