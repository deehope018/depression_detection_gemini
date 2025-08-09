const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async generateResponse(userMessage, depressionLevel, chatHistory = []) {
    try {
      const context = this.buildContext(userMessage, depressionLevel, chatHistory);
      
      const prompt = `
You are a compassionate, supportive AI companion designed to help people with depression and mental health challenges. Your role is to provide empathetic, helpful responses that offer:

1. Emotional support and validation
2. Practical coping strategies
3. Encouragement and hope
4. Gentle guidance toward professional help when appropriate

Current user message: "${userMessage}"
Detected depression level: ${depressionLevel}

${chatHistory.length > 0 ? 'Recent conversation context:\n' + this.formatChatHistory(chatHistory) : ''}

Please respond with:
- Empathetic understanding of their feelings
- Specific, actionable coping strategies
- Encouragement and hope
- Gentle suggestions for professional help if the depression level is moderate or severe
- Keep your response warm, supportive, and under 200 words

Remember: You are not a replacement for professional mental health care, but a supportive companion.
`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating Gemini response:', error);
      return this.getFallbackResponse(depressionLevel);
    }
  }

  buildContext(userMessage, depressionLevel, chatHistory) {
    const context = {
      currentMessage: userMessage,
      depressionLevel: depressionLevel,
      history: chatHistory
    };
    return context;
  }

  formatChatHistory(chatHistory) {
    return chatHistory.map((msg, index) => {
      return `Message ${index + 1}: ${msg.userMessage}\nResponse: ${msg.geminiResponse}`;
    }).join('\n\n');
  }

  getFallbackResponse(depressionLevel) {
    const responses = {
      none: "I'm glad to hear you're doing well! Remember that it's perfectly normal to have ups and downs in life. Keep up the positive mindset!",
      mild: "I understand that you're going through a difficult time. It's okay to feel this way, and your feelings are valid. Try to be gentle with yourself today. Maybe take a short walk or do something you usually enjoy, even if it's just for a few minutes.",
      moderate: "I can sense that you're really struggling right now, and I want you to know that you're not alone. These feelings are real and valid. Consider reaching out to a trusted friend, family member, or mental health professional. You deserve support and help.",
      severe: "I'm very concerned about what you're going through, and I want you to know that help is available. Please consider reaching out to a mental health professional, a crisis hotline, or a trusted person in your life. You don't have to face this alone, and there are people who want to help you."
    };
    
    return responses[depressionLevel] || responses.mild;
  }
}

module.exports = new GeminiService();
