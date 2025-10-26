# 🔐 Proctoring Features Testing Guide

## 🚀 Quick Start

### Step 1: Start the Application
```powershell
npm run dev
```

### Step 2: Open Your Browser
Navigate to: **http://localhost:5173**

### Step 3: Click "Take Proctored Test"
Or directly visit: **http://localhost:5173/test**

---

## ✨ All Proctoring Features Included

### 1. ✅ **Tab Switch Detection**
**What it does:** Detects when you switch away from the test tab

**How to test:**
1. Start the test
2. Press `Alt + Tab` to switch to another window
3. Switch back to the test
4. See a **MEDIUM severity warning** appear
5. Check the violations list on the right sidebar

**Expected behavior:**
- Warning message: "Tab Switch" 
- Event logged in violations list with timestamp
- Counter increments

---

### 2. ✅ **Test Close Prevention**
**What it does:** Warns you if you try to close the test tab

**How to test:**
1. Start the test
2. Try to close the browser tab (click X or press `Ctrl + W`)
3. Browser will show a confirmation dialog
4. Click "Stay on Page" to continue

**Expected behavior:**
- Browser native dialog appears
- Message: "Are you sure you want to leave? Your test progress may be lost."
- Must confirm to leave

---

### 3. ✅ **Video Capture (Live Camera Feed)**
**What it does:** Continuously captures your video feed

**How to test:**
1. When starting the test, grant camera permissions when prompted
2. Look at the **right sidebar** - you'll see your live video preview
3. The preview shows a "REC" indicator

**Expected behavior:**
- Live video preview visible in sidebar
- Red "REC" badge displayed
- Mirror view (flipped horizontally)
- Continuous recording throughout test

**Camera view location:** Right sidebar, top section

---

### 4. ✅ **Microphone Capture**
**What it does:** Monitors audio levels to detect sounds

**How to test:**
1. Grant microphone permissions when prompted
2. Check the "Proctoring Status" section (right sidebar)
3. The "Audio Active" indicator shows your current audio level
4. Make some noise (talk, clap, play music)
5. Watch the audio indicator change

**Expected behavior:**
- Audio indicator shows real-time levels
- Green checkmark when audio is detected
- X mark when silent

**Audio status location:** Right sidebar, "Proctoring Status" card

---

### 5. ✅ **Multiple Person Detection (AI-Powered)**
**What it does:** Uses TensorFlow.js to detect multiple faces in the video

**How to test:**
1. Start the test (camera must be enabled)
2. Look at "Proctoring Status" → "Face Detected" should show ✓
3. Have another person enter the camera frame
4. The system will detect multiple faces
5. A **HIGH severity warning** appears
6. Check violations list for "Multiple Persons Detected"

**Expected behavior:**
- Single face: Green checkmark "Face Detected"
- Multiple faces: Red X + HIGH severity warning
- "Multiple Faces: 2" indicator appears
- Event logged with face count

**AI Model:** BlazeFace (TensorFlow.js)
**Detection frequency:** Every 3 seconds

---

### 6. ✅ **Sound Detection**
**What it does:** Detects suspicious loud sounds

**How to test:**
1. Grant microphone permissions
2. Make a **loud noise** (shout, clap loudly, play music at high volume)
3. Audio level must exceed threshold (50 dB)
4. A **MEDIUM severity warning** appears
5. Check violations list for "Suspicious Sound"

**Expected behavior:**
- Warning: "Suspicious Sound Detected"
- Shows audio level in details (e.g., "Audio level: 65.3")
- Event logged with timestamp

**Threshold:** 50 dB (adjustable in config)

---

### 7. ✅ **Fullscreen Lock**
**What it does:** Forces the test to stay in fullscreen mode

**How to test:**
1. Start the test - it automatically enters fullscreen
2. Press `ESC` or `F11` to try exiting fullscreen
3. System immediately re-enters fullscreen
4. A **LOW severity warning** appears
5. Check violations list for "Fullscreen Exit Attempt"

**Expected behavior:**
- Test stays in fullscreen mode
- Cannot exit fullscreen without ending test
- Warning logged each escape attempt

**Note:** On some browsers, ESC may work after multiple attempts - this is a browser security limitation

---

## 📊 Real-Time Monitoring Dashboard

### Location: Right Sidebar

#### **Video Preview Section** (Top)
- Live camera feed with mirror view
- "REC" indicator showing active recording
- Real-time face detection overlay

#### **Proctoring Status** (Middle)
Shows real-time status of all monitoring:
- ✓ **Face Detected** - AI confirms your face is visible
- ⚠ **Multiple Faces** - Warns if >1 person detected
- 🎤 **Audio Active** - Real-time audio level indicator
- 🔄 **Tab Switches** - Counter of tab switch events

#### **Violations List** (Bottom)
Scrollable timeline showing all events:
- Each violation with timestamp
- Color-coded badges (High/Medium/Low severity)
- Icons for each violation type
- Click to see details

---

## 🎨 Visual Indicators

### Warning Banners (Top of Test)
- **High Severity** - Red background, alert triangle icon
- **Medium Severity** - Yellow background, alert circle icon  
- **Low Severity** - Blue background, info icon

### Status Colors
- **Green** ✓ - Everything normal
- **Yellow** ⚠ - Medium concern
- **Red** ❌ - High severity issue

---

## 🧪 Complete Testing Checklist

Test all features systematically:

```
□ Camera permission granted
□ Microphone permission granted
□ Video preview showing in sidebar
□ Fullscreen mode activated automatically
□ Face detected (green checkmark)

□ Tab switch - Press Alt+Tab → Warning appears
□ Multiple person - Have someone enter frame → HIGH warning
□ Loud sound - Shout/clap loudly → MEDIUM warning
□ Fullscreen exit - Press ESC → Re-enters fullscreen
□ Tab close attempt - Try Ctrl+W → Browser confirms

□ All violations appear in violations list
□ Timestamps are accurate
□ Severity badges correct colors
□ Test timer counting down
□ Can navigate between questions
```

---

## 🐛 Troubleshooting

### "Camera not working"
**Solution:**
1. Check browser permissions (click lock icon in address bar)
2. Ensure no other app is using the camera
3. Try a different browser (Chrome/Edge recommended)
4. Restart the browser

### "Face detection not working"
**Solution:**
1. Ensure camera is enabled
2. Make sure your face is well-lit
3. Look directly at the camera
4. Check browser console for errors
5. TensorFlow.js model takes ~5 seconds to load

### "Audio not detected"
**Solution:**
1. Check microphone permissions
2. Verify microphone is not muted
3. Test microphone in system settings
4. Try making louder sounds (threshold is 50 dB)

### "Fullscreen keeps exiting"
**Solution:**
- This is browser security - some browsers allow ESC to exit
- The system will re-enter fullscreen immediately
- Each exit attempt is logged as a violation

### "Warnings not appearing"
**Solution:**
1. Check right sidebar - warnings show there
2. Low severity warnings auto-dismiss after 5 seconds
3. Check violations list (bottom right) for history

---

## 📱 Browser Compatibility

**Recommended:**
- ✅ Chrome 90+ (Best support)
- ✅ Edge 90+ (Best support)
- ✅ Firefox 88+ (Good support)

**Limited Support:**
- ⚠️ Safari 14+ (Some features may not work)
- ❌ IE 11 (Not supported)

**Required Browser Features:**
- MediaDevices API (camera/microphone)
- Fullscreen API
- Web Audio API
- WebGL (for TensorFlow.js)

---

## 🔧 Configuration Options

All proctoring features can be configured in `TestInterfaceWithProctoring.tsx`:

```typescript
const proctoringService = new ProctoringService({
  enableVideoCapture: true,           // Enable/disable camera
  enableAudioCapture: true,           // Enable/disable microphone
  enableTabSwitchDetection: true,     // Enable/disable tab monitoring
  enableMultiplePersonDetection: true, // Enable/disable face detection
  enableSoundDetection: true,         // Enable/disable audio analysis
  enableFullscreenLock: true,         // Enable/disable fullscreen
  captureInterval: 5000,              // Screenshot interval (ms)
  audioThreshold: 50,                 // Sound detection threshold (dB)
});
```

---

## 📞 Need Help?

**Documentation:**
- Full technical docs: `PROCTORING.md`
- API reference: `PROCTORING.md` (Backend API section)
- Quick start: `QUICKSTART_PROCTORING.md`

**Common Issues:**
- Camera/mic permissions not granted
- Browser doesn't support required APIs
- TensorFlow.js model failed to load
- MongoDB not running (for backend)

---

## 🎯 Success Criteria

Your proctoring system is working correctly if:
1. ✅ Video preview shows your face
2. ✅ Tab switches trigger warnings
3. ✅ Multiple faces trigger HIGH severity alerts
4. ✅ Loud sounds trigger warnings
5. ✅ Fullscreen stays locked
6. ✅ All violations appear in sidebar list
7. ✅ Test timer counts down properly
8. ✅ Can answer questions and navigate

---

## 🚀 Next Steps

After testing:
1. Review violations in MongoDB (proctoring_sessions collection)
2. Test admin dashboard to view proctoring reports
3. Customize warning thresholds
4. Add video recording storage (S3/Azure)
5. Implement admin real-time monitoring
6. Add eye gaze tracking (future enhancement)

---

**Ready to test?** Visit **http://localhost:5173/test** and grant camera/microphone permissions! 🎥🎤
