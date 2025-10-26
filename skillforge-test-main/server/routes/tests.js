import express from 'express';
import { getDB } from '../config/database.js';
import { ObjectId } from 'mongodb';

const router = express.Router();

// Get all test results
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const tests = await db.collection('test_results').find({}).toArray();
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching test results', error: error.message });
  }
});

// Get test results for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const db = getDB();
    const tests = await db.collection('test_results')
      .find({ userId: req.params.userId })
      .sort({ completedAt: -1 })
      .toArray();
    
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching test results', error: error.message });
  }
});

// Submit test result
router.post('/', async (req, res) => {
  try {
    const db = getDB();
    const { userId, score, answers, questionsAttempted } = req.body;
    
    const result = await db.collection('test_results').insertOne({
      userId,
      score,
      answers,
      questionsAttempted,
      completedAt: new Date(),
    });
    
    res.status(201).json({ 
      message: 'Test result submitted successfully', 
      id: result.insertedId 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting test result', error: error.message });
  }
});

// Delete test result
router.delete('/:id', async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('test_results').deleteOne({ _id: new ObjectId(req.params.id) });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Test result not found' });
    }
    
    res.json({ message: 'Test result deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting test result', error: error.message });
  }
});

export default router;
