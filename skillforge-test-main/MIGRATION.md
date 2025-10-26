# Migration Guide: Supabase → MongoDB

This document explains the migration from Supabase to MongoDB.

## What Changed

### Removed
- ❌ `@supabase/supabase-js` package
- ❌ `src/integrations/supabase/` folder
- ❌ `supabase/config.toml`
- ❌ Environment variables: `VITE_SUPABASE_*`

### Added
- ✅ Express backend server (`server/` folder)
- ✅ MongoDB integration
- ✅ RESTful API endpoints
- ✅ JWT authentication
- ✅ New packages: `express`, `mongodb`, `axios`, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`, `concurrently`

## Architecture Changes

### Before (Supabase)
```
React App → Supabase JS Client → Supabase Cloud
```

### After (MongoDB)
```
React App → Axios → Express API → MongoDB
```

## Code Migration

### Authentication

**Before (Supabase):**
```typescript
import { supabase } from '@/integrations/supabase/client';

// Sign up
const { data, error } = await supabase.auth.signUp({
  email,
  password
});

// Sign in
const { data, error } = await supabase.auth.signIn({
  email,
  password
});
```

**After (MongoDB):**
```typescript
import { auth } from '@/integrations/mongodb/client';

// Sign up
const { data, error } = await auth.signUp(email, password);

// Sign in
const { data, error } = await auth.signIn(email, password);
```

### Database Queries

**Before (Supabase):**
```typescript
import { supabase } from '@/integrations/supabase/client';

// Get all records
const { data, error } = await supabase
  .from('questions')
  .select('*');

// Insert record
const { data, error } = await supabase
  .from('questions')
  .insert({ title, description });
```

**After (MongoDB):**
```typescript
import { mongoClient } from '@/integrations/mongodb/client';

// Get all records
const { data, error } = await mongoClient.get('/questions');

// Insert record
const { data, error } = await mongoClient.post('/questions', { 
  title, 
  description 
});
```

## Migration Steps for Existing Components

1. **Find all Supabase imports:**
   ```
   Search: @/integrations/supabase
   ```

2. **Replace with MongoDB client:**
   ```typescript
   // Old
   import { supabase } from '@/integrations/supabase/client';
   
   // New
   import { mongoClient, auth } from '@/integrations/mongodb/client';
   ```

3. **Update queries:**
   - Replace `supabase.from('table').select()` → `mongoClient.get('/endpoint')`
   - Replace `supabase.from('table').insert()` → `mongoClient.post('/endpoint', data)`
   - Replace `supabase.from('table').update()` → `mongoClient.put('/endpoint', data)`
   - Replace `supabase.from('table').delete()` → `mongoClient.delete('/endpoint')`

4. **Update auth calls:**
   - Replace `supabase.auth.signUp()` → `auth.signUp()`
   - Replace `supabase.auth.signIn()` → `auth.signIn()`
   - Replace `supabase.auth.signOut()` → `auth.signOut()`

## Environment Setup

1. **Update `.env` file:**
   ```env
   # Remove these:
   # VITE_SUPABASE_PROJECT_ID=...
   # VITE_SUPABASE_PUBLISHABLE_KEY=...
   # VITE_SUPABASE_URL=...
   
   # Add these:
   VITE_API_URL=http://localhost:3001/api
   MONGODB_URI=mongodb://localhost:27017/skillforge
   PORT=3001
   JWT_SECRET=your-random-secret-key
   ```

2. **Install MongoDB:**
   - Download from https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

3. **Install dependencies:**
   ```powershell
   npm install
   ```

4. **Start services:**
   ```powershell
   # Start MongoDB (if local)
   mongod
   
   # Start app (both frontend and backend)
   npm run dev:all
   ```

## API Endpoints Reference

All endpoints are prefixed with `/api`

### Auth
- `POST /api/auth/signup` - Register
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout
- `GET /api/auth/session` - Get session

### Users
- `GET /api/users` - List users
- `GET /api/users/:id` - Get user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Questions
- `GET /api/questions` - List questions
- `GET /api/questions/:id` - Get question
- `POST /api/questions` - Create question
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question

### Tests
- `GET /api/tests` - List all test results
- `GET /api/tests/user/:userId` - Get user's results
- `POST /api/tests` - Submit test result
- `DELETE /api/tests/:id` - Delete result

## Benefits of MongoDB Migration

1. **Full Control**: Own your database and backend logic
2. **Flexibility**: Customize API endpoints and business logic
3. **Local Development**: Can run entirely offline
4. **No Vendor Lock-in**: Standard MongoDB and Express
5. **Scalability**: Can optimize queries and add caching
6. **Cost**: Potentially lower costs at scale

## Troubleshooting

### "MongoDB not connected"
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`

### "Port 3001 already in use"
- Change `PORT` in `.env`
- Or kill existing process

### CORS errors
- Backend has CORS enabled for all origins in development
- Configure specific origins for production

### JWT errors
- Ensure `JWT_SECRET` is set in `.env`
- Check token is included in Authorization header

## Next Steps

1. Update all components that use Supabase
2. Test authentication flow
3. Test all CRUD operations
4. Add middleware for protected routes
5. Implement token refresh logic
6. Add input validation
7. Add rate limiting
8. Set up production database (MongoDB Atlas)

## Need Help?

Refer to:
- [SETUP.md](./SETUP.md) - Full documentation
- [MongoDB Docs](https://docs.mongodb.com)
- [Express Docs](https://expressjs.com)
