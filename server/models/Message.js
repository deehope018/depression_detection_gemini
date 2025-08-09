const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  userId: {
    type: String,
    required: true,
    index: true
  },
  userMessage: {
    type: String,
    required: true,
    trim: true
  },
  depressionLevel: {
    type: String,
    enum: ['none', 'mild', 'moderate', 'severe'],
    required: true
  },
  depressionScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  geminiResponse: {
    type: String,
    required: true,
    trim: true
  },
  inputType: {
    type: String,
    enum: ['text', 'voice'],
    default: 'text'
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
});

// Index for efficient querying of recent messages
messageSchema.index({ sessionId: 1, timestamp: -1 });

// Method to get recent messages for context
messageSchema.statics.getRecentMessages = function(sessionId, limit = 5) {
  return this.find({ sessionId })
    .sort({ timestamp: -1 })
    .limit(limit)
    .select('userMessage geminiResponse depressionLevel timestamp')
    .lean();
};

module.exports = mongoose.model('Message', messageSchema);
