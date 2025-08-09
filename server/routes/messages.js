const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const depressionClassifier = require('../utils/depressionModel');
const geminiService = require('../utils/geminiService');

// POST /api/messages - Process user message and get response
router.post('/', async (req, res) => {
  try {
    const { message, sessionId, userId, inputType = 'text' } = req.body;

    if (!message || !sessionId || !userId) {
      return res.status(400).json({ 
        error: 'Missing required fields: message, sessionId, userId' 
      });
    }

    // Classify depression level using custom model
    const depressionResult = await depressionClassifier.classifyText(message);
    
    // Get recent chat history for context
    const recentMessages = await Message.getRecentMessages(sessionId, 3);
    
    // Generate Gemini response
    const geminiResponse = await geminiService.generateResponse(
      message, 
      depressionResult.level, 
      recentMessages
    );

    // Save message to database
    const newMessage = new Message({
      sessionId,
      userId,
      userMessage: message,
      depressionLevel: depressionResult.level,
      depressionScore: depressionResult.score,
      geminiResponse,
      inputType
    });

    await newMessage.save();

    // Return response
    res.json({
      success: true,
      data: {
        messageId: newMessage._id,
        depressionLevel: depressionResult.level,
        depressionScore: depressionResult.score,
        geminiResponse,
        timestamp: newMessage.timestamp
      }
    });

  } catch (error) {
    console.error('Error processing message:', error);
    res.status(500).json({ 
      error: 'Failed to process message',
      message: error.message 
    });
  }
});

// GET /api/messages/:sessionId - Get chat history for a session
router.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { limit = 20 } = req.query;

    const messages = await Message.find({ sessionId })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .select('userMessage geminiResponse depressionLevel depressionScore inputType timestamp')
      .lean();

    res.json({
      success: true,
      data: messages.reverse() // Return in chronological order
    });

  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ 
      error: 'Failed to fetch messages',
      message: error.message 
    });
  }
});

// GET /api/messages/stats/:sessionId - Get depression statistics for a session
router.get('/stats/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;

    const stats = await Message.aggregate([
      { $match: { sessionId } },
      {
        $group: {
          _id: null,
          totalMessages: { $sum: 1 },
          avgDepressionScore: { $avg: '$depressionScore' },
          maxDepressionScore: { $max: '$depressionScore' },
          minDepressionScore: { $min: '$depressionScore' },
          depressionLevels: { $push: '$depressionLevel' }
        }
      }
    ]);

    if (stats.length === 0) {
      return res.json({
        success: true,
        data: {
          totalMessages: 0,
          avgDepressionScore: 0,
          maxDepressionScore: 0,
          minDepressionScore: 0,
          depressionLevels: []
        }
      });
    }

    const levelCounts = stats[0].depressionLevels.reduce((acc, level) => {
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        ...stats[0],
        depressionLevels: levelCounts
      }
    });

  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ 
      error: 'Failed to fetch statistics',
      message: error.message 
    });
  }
});

module.exports = router;
