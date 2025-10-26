import express from 'express';
import { getDB } from '../config/database.js';
import { ObjectId } from 'mongodb';

const router = express.Router();

// Get all questions
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const questions = await db.collection('questions').find({}).toArray();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching questions', error: error.message });
  }
});

// Get question by ID
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const question = await db.collection('questions').findOne({ _id: new ObjectId(req.params.id) });
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching question', error: error.message });
  }
});

// Create question
router.post('/', async (req, res) => {
  try {
    const db = getDB();
    const { title, description, category, difficulty, options, correctAnswer } = req.body;
    
    const result = await db.collection('questions').insertOne({
      title,
      description,
      category,
      difficulty,
      options,
      correctAnswer,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    
    res.status(201).json({ 
      message: 'Question created successfully', 
      id: result.insertedId 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating question', error: error.message });
  }
});

// Update question
router.put('/:id', async (req, res) => {
  try {
    const db = getDB();
    const { title, description, category, difficulty, options, correctAnswer } = req.body;
    
    const result = await db.collection('questions').updateOne(
      { _id: new ObjectId(req.params.id) },
      { 
        $set: { 
          title,
          description,
          category,
          difficulty,
          options,
          correctAnswer,
          updatedAt: new Date() 
        } 
      }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json({ message: 'Question updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating question', error: error.message });
  }
});

// Delete question
router.delete('/:id', async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('questions').deleteOne({ _id: new ObjectId(req.params.id) });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting question', error: error.message });
  }
});

export default router;
