import express from 'express';
import { getDB } from '../config/database.js';
import { ObjectId } from 'mongodb';

const router = express.Router();

// Save proctoring session
router.post('/sessions', async (req, res) => {
  try {
    const db = getDB();
    const { userId, testId, startTime, config } = req.body;
    
    const result = await db.collection('proctoring_sessions').insertOne({
      userId,
      testId,
      startTime: new Date(startTime),
      config,
      events: [],
      violations: [],
      isActive: true,
      createdAt: new Date(),
    });
    
    res.status(201).json({ 
      message: 'Proctoring session created', 
      sessionId: result.insertedId 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating proctoring session', error: error.message });
  }
});

// Add proctoring event to session
router.post('/sessions/:sessionId/events', async (req, res) => {
  try {
    const db = getDB();
    const { sessionId } = req.params;
    const { type, severity, details, timestamp } = req.body;
    
    const event = {
      type,
      severity,
      details,
      timestamp: new Date(timestamp),
      _id: new ObjectId(),
    };
    
    const result = await db.collection('proctoring_sessions').updateOne(
      { _id: new ObjectId(sessionId) },
      { 
        $push: { events: event },
        $inc: { [`violationCounts.${type}`]: 1 }
      }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Session not found' });
    }
    
    res.json({ message: 'Event added successfully', eventId: event._id });
  } catch (error) {
    res.status(500).json({ message: 'Error adding event', error: error.message });
  }
});

// End proctoring session
router.put('/sessions/:sessionId/end', async (req, res) => {
  try {
    const db = getDB();
    const { sessionId } = req.params;
    const { endTime, summary } = req.body;
    
    const result = await db.collection('proctoring_sessions').updateOne(
      { _id: new ObjectId(sessionId) },
      { 
        $set: { 
          endTime: new Date(endTime),
          summary,
          isActive: false,
          updatedAt: new Date()
        } 
      }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Session not found' });
    }
    
    res.json({ message: 'Session ended successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error ending session', error: error.message });
  }
});

// Get proctoring session details
router.get('/sessions/:sessionId', async (req, res) => {
  try {
    const db = getDB();
    const { sessionId } = req.params;
    
    const session = await db.collection('proctoring_sessions').findOne({ 
      _id: new ObjectId(sessionId) 
    });
    
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }
    
    res.json(session);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching session', error: error.message });
  }
});

// Get all proctoring sessions for a user
router.get('/users/:userId/sessions', async (req, res) => {
  try {
    const db = getDB();
    const { userId } = req.params;
    
    const sessions = await db.collection('proctoring_sessions')
      .find({ userId })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching sessions', error: error.message });
  }
});

// Get proctoring statistics for a test
router.get('/tests/:testId/statistics', async (req, res) => {
  try {
    const db = getDB();
    const { testId } = req.params;
    
    const sessions = await db.collection('proctoring_sessions')
      .find({ testId })
      .toArray();
    
    // Calculate statistics
    const totalSessions = sessions.length;
    const totalViolations = sessions.reduce((sum, session) => {
      return sum + (session.events?.length || 0);
    }, 0);
    
    const violationsByType = {};
    sessions.forEach(session => {
      session.events?.forEach(event => {
        violationsByType[event.type] = (violationsByType[event.type] || 0) + 1;
      });
    });
    
    const highSeverityCount = sessions.reduce((sum, session) => {
      return sum + (session.events?.filter(e => e.severity === 'high').length || 0);
    }, 0);
    
    res.json({
      totalSessions,
      totalViolations,
      violationsByType,
      highSeverityCount,
      averageViolationsPerSession: totalSessions > 0 ? (totalViolations / totalSessions).toFixed(2) : 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching statistics', error: error.message });
  }
});

// Save video/audio recording metadata
router.post('/recordings', async (req, res) => {
  try {
    const db = getDB();
    const { sessionId, recordingType, duration, fileUrl, timestamp } = req.body;
    
    const result = await db.collection('proctoring_recordings').insertOne({
      sessionId,
      recordingType, // 'video' or 'audio'
      duration,
      fileUrl,
      timestamp: new Date(timestamp),
      createdAt: new Date(),
    });
    
    // Update session with recording reference
    await db.collection('proctoring_sessions').updateOne(
      { _id: new ObjectId(sessionId) },
      { $push: { recordings: result.insertedId } }
    );
    
    res.status(201).json({ 
      message: 'Recording metadata saved', 
      recordingId: result.insertedId 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error saving recording', error: error.message });
  }
});

export default router;
