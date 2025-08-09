const express = require('express');
const router = express.Router();
const geminiService = require('../utils/geminiService');

// POST /api/gemini/chat - Direct chat with Gemini
router.post('/chat', async (req, res) => {
  try {
    const { message, depressionLevel = 'mild', chatHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ 
        error: 'Message is required' 
      });
    }

    const response = await geminiService.generateResponse(
      message, 
      depressionLevel, 
      chatHistory
    );

    res.json({
      success: true,
      data: {
        response,
        depressionLevel,
        timestamp: new Date()
      }
    });

  } catch (error) {
    console.error('Error in Gemini chat:', error);
    res.status(500).json({ 
      error: 'Failed to generate response',
      message: error.message 
    });
  }
});

// GET /api/gemini/health - Check Gemini service health
router.get('/health', async (req, res) => {
  try {
    // Test Gemini connection with a simple prompt
    const testResponse = await geminiService.generateResponse(
      'Hello, this is a test message.',
      'none',
      []
    );

    res.json({
      success: true,
      message: 'Gemini service is working',
      testResponse: testResponse.substring(0, 100) + '...'
    });

  } catch (error) {
    console.error('Gemini health check failed:', error);
    res.status(500).json({ 
      error: 'Gemini service is not responding',
      message: error.message 
    });
  }
});

module.exports = router;
