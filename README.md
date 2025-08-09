# Depression Detection & Support Application

A full-stack web application that provides AI-powered depression detection and supportive responses using custom ML models and Gemini AI.

## 🌟 Features

### Frontend (React + Tailwind CSS)
- **Clean, Modern UI** with dark/light theme toggle
- **Two Input Methods**:
  - Text-based depression detection
  - Voice-based depression detection using Web Speech API
- **Real-time Chat Interface** with message history
- **Depression Level Indicators** with color-coded badges
- **Responsive Design** that works on all devices

### Backend (Node.js + Express)
- **RESTful API** with proper error handling and validation
- **MongoDB Integration** for persistent chat history
- **Custom ML Model Integration** for depression classification
- **Gemini AI Integration** for supportive responses
- **Security Features** including rate limiting and CORS protection

### AI & ML Features
- **Custom Depression Classification Model** (placeholder for your trained model)
- **Gemini 1.5 Flash** for empathetic, supportive responses
- **Context-Aware Conversations** using chat history
- **Depression Level Detection** (none, mild, moderate, severe)

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Gemini API key from Google AI Studio

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd depression-detection-app
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd client
   npm install
   cd ..
   ```

3. **Environment Setup**
   ```bash
   # Copy environment template
   cp env.example .env
   
   # Edit .env with your configuration
   nano .env
   ```

4. **Configure Environment Variables**
   ```env
   # MongoDB Connection
   MONGODB_URI=mongodb://localhost:27017/depression-detection
   
   # Gemini API Configuration
   GEMINI_API_KEY=your_gemini_api_key_here
   
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   
   # Security
   SESSION_SECRET=your_session_secret_here
   ```

5. **Start the application**
   ```bash
   # Development mode (runs both frontend and backend)
   npm run dev
   
   # Or run separately:
   # Backend only
   npm run server
   
   # Frontend only
   cd client && npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 Configuration

### MongoDB Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Create a database named `depression-detection`
3. Update the `MONGODB_URI` in your `.env` file

### Gemini API Setup
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add the key to your `.env` file as `GEMINI_API_KEY`

### Custom ML Model Integration
The application includes a placeholder for your custom depression classification model in `server/utils/depressionModel.js`. Replace the placeholder implementation with your actual trained model:

```javascript
// In server/utils/depressionModel.js
async classifyText(text) {
  // Replace this with your actual model prediction
  const prediction = await yourModel.predict(text);
  return {
    score: prediction.score,
    level: prediction.level,
    confidence: prediction.confidence
  };
}
```

## 📁 Project Structure

```
depression-detection-app/
├── server/                 # Backend application
│   ├── config/            # Database configuration
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   └── index.js           # Main server file
├── client/                # Frontend application
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   └── index.js       # Main React file
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## 🔌 API Endpoints

### Messages
- `POST /api/messages` - Send a message and get AI response
- `GET /api/messages/:sessionId` - Get chat history
- `GET /api/messages/stats/:sessionId` - Get depression statistics

### Gemini
- `POST /api/gemini/chat` - Direct chat with Gemini
- `GET /api/gemini/health` - Test Gemini connection

### Health
- `GET /api/health` - Server health check

## 🎨 Features in Detail

### Voice Input
- Uses Web Speech API for real-time speech-to-text
- Supports multiple browsers (Chrome, Edge, Safari)
- Automatic transcription with live preview
- Error handling for unsupported browsers

### Depression Detection
- Custom ML model integration point
- Four depression levels: none, mild, moderate, severe
- Confidence scoring (0-100)
- Visual indicators with color coding

### Chat Interface
- Real-time message updates
- Scrollable chat history
- Message timestamps
- Depression level indicators
- Loading states and error handling

### Theme Support
- Dark/light mode toggle
- Persistent theme preference
- Responsive design for all screen sizes

## 🔒 Security Features

- **Rate Limiting** - Prevents API abuse
- **CORS Protection** - Secure cross-origin requests
- **Input Validation** - Sanitizes all user inputs
- **Error Handling** - Graceful error responses
- **Environment Variables** - Secure configuration management

## 🚨 Important Notes

### Mental Health Disclaimer
This application is designed to provide support and guidance, but it is **NOT a replacement for professional mental health care**. If you're experiencing severe depression or having thoughts of self-harm, please:

1. Contact a mental health professional
2. Call a crisis hotline (e.g., 988 in the US)
3. Seek immediate medical attention if needed

### Browser Compatibility
- Voice recording requires HTTPS in production
- Web Speech API is not supported in all browsers
- Chrome, Edge, and Safari have the best support

## 🛠️ Development

### Adding New Features
1. Backend: Add routes in `server/routes/`
2. Frontend: Add components in `client/src/components/`
3. API: Update services in `client/src/services/api.js`

### Testing
```bash
# Test backend
npm run server

# Test frontend
cd client && npm start

# Test API endpoints
curl http://localhost:5000/api/health
```

### Deployment
1. Set `NODE_ENV=production` in environment
2. Build frontend: `cd client && npm run build`
3. Deploy to your preferred hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions:
1. Check the documentation
2. Review the code comments
3. Open an issue on GitHub

---

**Remember**: This application is for educational and support purposes only. Always seek professional help for serious mental health concerns.
