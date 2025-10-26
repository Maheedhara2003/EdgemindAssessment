# Proctoring System Documentation

## Overview

The SkillForge platform includes an advanced AI-powered proctoring system that monitors test-takers in real-time to ensure exam integrity. The system uses computer vision, audio analysis, and behavioral monitoring to detect potential cheating attempts.

## Features

### 1. **Video Surveillance** 📹
- Real-time webcam monitoring
- Continuous video capture throughout the test
- Face detection using TensorFlow.js BlazeFace model
- Video preview visible to the test-taker

### 2. **Face Detection** 👤
- **Single Person Detection**: Ensures only one person is visible
- **Multiple Face Detection**: Alerts when more than one face is detected
- **No Face Detection**: Warns when no face is visible in the frame
- Runs every 3 seconds with confidence scoring

### 3. **Audio Monitoring** 🎤
- Real-time microphone access
- Audio level analysis
- **Suspicious Sound Detection**: Detects conversations, loud noises, or background voices
- Configurable audio threshold (default: 50/255)

### 4. **Tab Switch Detection** 🔄
- Monitors when the user switches tabs or minimizes the browser
- Tracks window blur and visibility change events
- Counts and logs every tab switch attempt
- Escalating severity (warning → high risk after 3+ switches)

### 5. **Fullscreen Lock** 🖥️
- Forces test to run in fullscreen mode
- Detects when user exits fullscreen
- Automatically attempts to re-enter fullscreen
- Logs fullscreen exit attempts

### 6. **Tab Close Prevention** 🚫
- Prevents accidental or intentional tab closure
- Shows browser warning dialog when attempting to close
- Logs close attempts as high-severity violations

### 7. **Real-time Warnings** ⚠️
- Instant visual alerts for violations
- Color-coded severity levels (low/medium/high)
- Auto-dismissal for low-severity warnings
- Manual dismissal required for critical violations

### 8. **Violations Log** 📊
- Complete timeline of all proctoring events
- Categorized by type and severity
- Timestamped entries
- Exportable data for review

## Architecture

### Frontend Components

#### 1. **ProctoringService** (`src/lib/proctoring.ts`)
Core service handling:
- Media capture (video/audio)
- Tab switch detection
- Fullscreen management
- Audio level monitoring
- Event emission and logging

```typescript
const proctoringService = new ProctoringService({
  enableVideoCapture: true,
  enableAudioCapture: true,
  enableTabSwitchDetection: true,
  enableMultiplePersonDetection: true,
  enableSoundDetection: true,
  enableFullscreenLock: true,
  captureInterval: 5000,
  audioThreshold: 50,
});

await proctoringService.start();
```

#### 2. **FaceDetectionService** (`src/lib/faceDetection.ts`)
AI-powered face detection:
- Uses TensorFlow.js with BlazeFace model
- Detects faces, counts them, calculates confidence
- Lightweight and runs in the browser
- No server-side processing needed

```typescript
import { faceDetectionService } from '@/lib/faceDetection';

await faceDetectionService.initialize();
await faceDetectionService.startDetection(
  videoStream,
  (result) => {
    console.log(`Faces detected: ${result.faceCount}`);
    console.log(`Multiple faces: ${result.multipleFaces}`);
  },
  3000 // Check every 3 seconds
);
```

#### 3. **UI Components** (`src/components/proctoring/`)
- `VideoPreview`: Shows live camera feed
- `ProctoringStatus`: Displays real-time monitoring status
- `ProctoringWarning`: Alert component for violations
- `ViolationsList`: Timeline of all detected violations

### Backend API

#### Proctoring Routes (`/api/proctoring`)

**Create Session:**
```http
POST /api/proctoring/sessions
Content-Type: application/json

{
  "userId": "user_id",
  "testId": "test_id",
  "startTime": "2025-01-23T10:00:00Z",
  "config": {
    "enableVideoCapture": true,
    "enableAudioCapture": true
  }
}
```

**Add Event:**
```http
POST /api/proctoring/sessions/:sessionId/events
Content-Type: application/json

{
  "type": "tab_switch",
  "severity": "medium",
  "details": "Tab switch count: 2",
  "timestamp": "2025-01-23T10:05:00Z"
}
```

**End Session:**
```http
PUT /api/proctoring/sessions/:sessionId/end
Content-Type: application/json

{
  "endTime": "2025-01-23T11:00:00Z",
  "summary": {
    "totalViolations": 5,
    "highSeverityCount": 2
  }
}
```

**Get Statistics:**
```http
GET /api/proctoring/tests/:testId/statistics
```

Response:
```json
{
  "totalSessions": 150,
  "totalViolations": 87,
  "violationsByType": {
    "tab_switch": 45,
    "multiple_faces": 12,
    "no_face": 18,
    "suspicious_sound": 12
  },
  "highSeverityCount": 23,
  "averageViolationsPerSession": "0.58"
}
```

## Event Types

| Event Type | Description | Severity | Trigger |
|------------|-------------|----------|---------|
| `tab_switch` | User switched tabs or minimized window | Medium/High | Window blur, visibility change |
| `multiple_faces` | More than one face detected | High | Face count > 1 |
| `no_face` | No face visible in camera | Medium | Face count = 0 |
| `suspicious_sound` | Loud noise or conversation detected | Medium | Audio level > threshold |
| `tab_close_attempt` | User tried to close the test tab | High | beforeunload event |
| `fullscreen_exit` | User exited fullscreen mode | High | Fullscreen change event |

## Severity Levels

| Level | Color | Actions |
|-------|-------|---------|
| **Low** | Yellow | Auto-dismiss after 5s, logged |
| **Medium** | Orange | Requires manual dismiss, logged |
| **High** | Red | Requires attention, may affect score |

## Integration Example

```typescript
import { useState, useEffect, useRef } from 'react';
import { ProctoringService } from '@/lib/proctoring';
import { faceDetectionService } from '@/lib/faceDetection';

function TestPage() {
  const proctoringService = useRef(new ProctoringService());
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const startProctoring = async () => {
      // Start proctoring
      await proctoringService.current.start();

      // Subscribe to events
      proctoringService.current.onEvent((event) => {
        setEvents(prev => [...prev, event]);
        
        // Send to backend
        fetch('/api/proctoring/sessions/SESSION_ID/events', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(event),
        });
      });

      // Start face detection
      const stream = proctoringService.current.getVideoStream();
      if (stream) {
        await faceDetectionService.startDetection(stream, (result) => {
          if (result.multipleFaces) {
            // Handle multiple faces
          }
        });
      }
    };

    startProctoring();

    return () => {
      proctoringService.current.stop();
      faceDetectionService.stopDetection();
    };
  }, []);

  return (
    <div>
      {/* Test UI */}
    </div>
  );
}
```

## Database Schema

### proctoring_sessions Collection
```javascript
{
  _id: ObjectId,
  userId: String,
  testId: String,
  startTime: Date,
  endTime: Date,
  config: {
    enableVideoCapture: Boolean,
    enableAudioCapture: Boolean,
    enableTabSwitchDetection: Boolean,
    // ... other config options
  },
  events: [{
    _id: ObjectId,
    type: String,
    severity: String,
    details: String,
    timestamp: Date
  }],
  violationCounts: {
    tab_switch: Number,
    multiple_faces: Number,
    no_face: Number,
    suspicious_sound: Number,
    // ... counts for each violation type
  },
  recordings: [ObjectId], // References to recording documents
  isActive: Boolean,
  summary: {
    totalViolations: Number,
    highSeverityCount: Number,
    flaggedForReview: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

### proctoring_recordings Collection
```javascript
{
  _id: ObjectId,
  sessionId: ObjectId,
  recordingType: String, // 'video' or 'audio'
  duration: Number, // seconds
  fileUrl: String, // S3/cloud storage URL
  timestamp: Date,
  createdAt: Date
}
```

## Configuration

### Environment Variables

```env
# Proctoring Configuration (optional)
PROCTORING_AUDIO_THRESHOLD=50
PROCTORING_FACE_CHECK_INTERVAL=3000
PROCTORING_CAPTURE_INTERVAL=5000
```

### Customization

You can customize the proctoring behavior:

```typescript
const customConfig = {
  enableVideoCapture: true,
  enableAudioCapture: false, // Disable audio if not needed
  enableTabSwitchDetection: true,
  enableMultiplePersonDetection: true,
  enableSoundDetection: false,
  enableFullscreenLock: false, // Allow windowed mode
  captureInterval: 10000, // Capture every 10s instead of 5s
  audioThreshold: 70, // Higher threshold = less sensitive
};

const service = new ProctoringService(customConfig);
```

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Video Capture | ✅ | ✅ | ✅ | ✅ |
| Audio Capture | ✅ | ✅ | ✅ | ✅ |
| Face Detection | ✅ | ✅ | ✅ | ✅ |
| Fullscreen API | ✅ | ✅ | ✅ | ✅ |
| Tab Switch Detection | ✅ | ✅ | ✅ | ✅ |

**Minimum Requirements:**
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- WebRTC support
- JavaScript enabled

## Performance Considerations

- **Face Detection**: Runs every 3 seconds (configurable)
- **Audio Analysis**: Continuous but lightweight
- **TensorFlow.js**: ~5MB initial download, cached locally
- **BlazeFace Model**: ~200KB, loaded once
- **CPU Usage**: ~5-10% for face detection
- **Memory Usage**: ~50-100MB

## Privacy & Security

1. **Local Processing**: Face detection runs entirely in the browser
2. **No Video Upload**: Only metadata and events are sent to the server
3. **Consent Required**: User must explicitly agree before proctoring starts
4. **Transparent**: Test-taker can see their own video feed
5. **Data Retention**: Configure retention policies for proctoring logs
6. **Encryption**: All API calls should use HTTPS

## Troubleshooting

### Camera/Microphone Access Denied
```
Error: Camera/Microphone access denied
```
**Solution**: User must grant permissions in browser settings

### Face Detection Not Working
```
Error: Failed to load face detection model
```
**Solution**: Check internet connection, TensorFlow.js downloads the model on first use

### High CPU Usage
**Solution**: Increase `captureInterval` to reduce frequency

### False Positives (Audio)
**Solution**: Increase `audioThreshold` value

## Future Enhancements

- [ ] Screen recording/sharing detection
- [ ] Eye gaze tracking
- [ ] Mobile device detection in camera
- [ ] Voice recognition (speaker identification)
- [ ] Automated cheating risk scoring
- [ ] Admin dashboard for real-time monitoring
- [ ] ML model for behavior pattern analysis
- [ ] Integration with ID verification services

## Testing

### Manual Testing
1. Navigate to `/test/proctored`
2. Allow camera and microphone access
3. Click "I Agree, Start Test"
4. Test each violation type:
   - Switch tabs → Check warning appears
   - Cover camera → Check "No face" detection
   - Have someone else visible → Check "Multiple faces"
   - Make loud noise → Check sound detection
   - Exit fullscreen → Check fullscreen warning

### Automated Testing
```bash
# Run unit tests
npm run test

# Test proctoring service
npm run test:proctoring

# Test face detection
npm run test:face-detection
```

## Support

For issues or questions:
- GitHub Issues: [repository]/issues
- Email: support@skillforge.com
- Documentation: [repository]/docs/proctoring.md

## License

Proprietary - See LICENSE file for details.
