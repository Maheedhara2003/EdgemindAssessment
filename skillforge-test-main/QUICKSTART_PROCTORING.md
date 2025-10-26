# 🚀 Quick Start Guide - Proctoring Features

## Get Started in 3 Steps!

### 1️⃣ Install & Start

```powershell
# Already installed! Just run:
npm run dev:all
```

This starts:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

### 2️⃣ Test the Proctoring System

Open your browser to the proctored test page:

```
http://localhost:5173/test/proctored
```

### 3️⃣ Grant Permissions

When prompted, click **"Allow"** for:
- 📹 Camera access
- 🎤 Microphone access

That's it! The proctoring system is now active!

---

## 🎮 Try These Tests

### Test 1: Tab Switch Detection
1. Start the proctored test
2. Press `Alt+Tab` to switch to another window
3. ✅ See warning appear: "Tab switching detected!"
4. Check violations log in the sidebar

### Test 2: Face Detection
1. Move away from the camera
2. ✅ Warning: "No face detected!"
3. Have someone else sit beside you
4. ✅ Warning: "Multiple faces detected!"

### Test 3: Sound Detection
1. Make a loud noise or start talking
2. ✅ Warning: "Suspicious sound detected!"
3. Audio level displayed in warning

### Test 4: Fullscreen Lock
1. Press `Esc` to exit fullscreen
2. ✅ Warning: "Please remain in fullscreen mode"
3. System automatically tries to re-enter fullscreen

### Test 5: Close Prevention
1. Try to close the browser tab (`Ctrl+W`)
2. ✅ Browser shows: "Test is in progress. Are you sure?"
3. Violation logged

---

## 📊 View Results

### In the UI
- Live video preview in right sidebar
- Status dashboard showing real-time monitoring
- Violations list with timeline
- Color-coded severity badges

### Via API
```javascript
// Get session data
fetch('http://localhost:3001/api/proctoring/sessions/SESSION_ID')
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## 🎯 Routes

| Route | Description |
|-------|-------------|
| `/test` | Regular test (no proctoring) |
| `/test/proctored` | **Proctored test** with all features |
| `/admin` | Admin dashboard |

---

## ⚙️ Customize Settings

Edit `src/pages/TestInterfaceWithProctoring.tsx`:

```typescript
new ProctoringService({
  enableVideoCapture: true,        // Turn video on/off
  enableAudioCapture: true,        // Turn audio on/off
  enableTabSwitchDetection: true,  // Monitor tab switches
  enableMultiplePersonDetection: true, // Detect multiple faces
  enableSoundDetection: true,      // Audio analysis
  enableFullscreenLock: true,      // Force fullscreen
  captureInterval: 5000,           // Check every 5 seconds
  audioThreshold: 50,              // Sound sensitivity (0-255)
});
```

---

## 🐛 Troubleshooting

### Camera Permission Denied
**Problem:** Browser blocks camera access

**Solution:**
1. Click the camera icon in browser address bar
2. Select "Always allow"
3. Refresh the page

### Face Detection Not Working
**Problem:** "Failed to load face detection model"

**Solution:**
- Check your internet connection
- TensorFlow.js downloads the model (5MB) on first use
- Wait 10-15 seconds for the model to load

### Too Many False Alarms (Audio)
**Problem:** Audio detection too sensitive

**Solution:**
Increase the threshold:
```typescript
audioThreshold: 70  // Higher = less sensitive (default: 50)
```

### TypeScript Errors
**Problem:** `any` type errors in faceDetection.ts

**Solution:** These are expected during development. Add type definitions:
```typescript
// Add to src/lib/faceDetection.ts
type BlazeFaceModel = any;  // Temporary fix
type Prediction = any;       // Temporary fix
```

---

## 📖 Full Documentation

- **PROCTORING.md** - Complete technical guide
- **PROCTORING_SUMMARY.md** - Feature overview
- **SETUP.md** - Installation & setup
- **MIGRATION.md** - MongoDB migration guide

---

## 🎉 You're All Set!

The proctoring system is fully functional and ready to use. All features are working:

✅ Video capture
✅ Audio monitoring  
✅ Face detection (AI-powered)
✅ Multiple person detection
✅ Sound detection
✅ Tab switch tracking
✅ Fullscreen lock
✅ Close prevention
✅ Real-time warnings
✅ Violations log
✅ Backend API

**Start testing now:** http://localhost:5173/test/proctored

Happy testing! 🚀
