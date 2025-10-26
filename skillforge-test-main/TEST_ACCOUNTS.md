# Test Accounts

## Setup Instructions

### Option A: Using Local MongoDB

1. **Start MongoDB** (open a NEW PowerShell window):
   ```powershell
   mongod --dbpath "C:\data\db"
   ```
   Keep this window open!

2. **Seed the database** (in your main terminal):
   ```powershell
   npm run seed
   ```

3. **Start the application**:
   ```powershell
   npm run dev:all
   ```

4. **Open your browser**: http://localhost:5173

### Option B: Using MongoDB Atlas (Cloud)

1. **Update .env** with your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillforge
   ```

2. **Seed the database**:
   ```powershell
   npm run seed
   ```

3. **Start the application**:
   ```powershell
   npm run dev:all
   ```

4. **Open your browser**: http://localhost:5173

---

## Login Credentials

### Admin Account
- **Email**: `admin@skillforge.com`
- **Password**: `admin123`
- **Role**: Administrator
- **Name**: Admin User

### Regular User Account
- **Email**: `user@skillforge.com`
- **Password**: `user123`
- **Role**: User
- **Name**: Test User

### Additional Test Users
- **Email**: `john.doe@example.com`
  - **Password**: `password123`
  - **Name**: John Doe
  
- **Email**: `jane.smith@example.com`
  - **Password**: `password123`
  - **Name**: Jane Smith

---

## What Gets Created

### Users (4)
- 1 Admin account
- 3 Regular user accounts

### Questions (8)
Sample questions covering:
- Data Structures
- React
- Databases (MongoDB)
- JavaScript
- Web Development
- CSS
- Version Control (Git)

### Test Results (2)
- Pre-populated test history for `user@skillforge.com`
- Scores: 85% and 92%

### Proctoring Session (1)
- Sample proctoring session with violations
- Linked to `user@skillforge.com`

---

## Testing Different Features

### For Admin Testing
1. Login with `admin@skillforge.com`
2. Access admin dashboard
3. View all users, tests, and results
4. Monitor proctoring sessions

### For User Testing
1. Login with `user@skillforge.com`
2. View test history (2 completed tests)
3. Take a new test at `/test`
4. Try proctored test at `/test/proctored`

### For Proctoring Testing
1. Navigate to: http://localhost:5173/test/proctored
2. Grant camera/microphone permissions
3. Test violations:
   - Switch tabs (Alt+Tab)
   - Try to exit fullscreen (ESC)
   - Make loud sounds
   - Move away from camera (face detection)
   - Have another person enter frame

---

## Database Collections

After seeding, your MongoDB will have:

- **users** - 4 user accounts with hashed passwords
- **questions** - 8 sample questions with answers
- **test_results** - 2 completed test records
- **proctoring_sessions** - 1 sample proctoring session with events

---

## Troubleshooting

### "Connection refused" error
- Ensure MongoDB is running: `mongod --dbpath "C:\data\db"`
- Check connection string in `.env`: `MONGODB_URI=mongodb://localhost:27017/skillforge`

### "Cannot seed database"
- Verify MongoDB is accessible
- Check if port 27017 is available
- Try MongoDB Compass to test connection

### "Login not working"
- Verify you ran `npm run seed` successfully
- Check backend is running on port 3001
- Open browser console for error messages

---

## Resetting Data

To clear and re-seed the database:

```powershell
npm run seed
```

This will:
1. Delete all existing data
2. Create fresh test accounts
3. Generate sample questions and test results
4. Create sample proctoring data

---

## Security Notes

⚠️ **Important**: These are test credentials only!

- Change passwords in production
- Update `JWT_SECRET` in `.env`
- Use strong passwords
- Enable proper authentication
- Implement rate limiting
- Add CAPTCHA for production

---

## Next Steps

1. ✅ Seed the database
2. ✅ Test login with provided credentials
3. ✅ Explore user dashboard
4. ✅ Try taking a test
5. ✅ Test proctoring features
6. 🔧 Customize questions/tests
7. 🔧 Add more features as needed
