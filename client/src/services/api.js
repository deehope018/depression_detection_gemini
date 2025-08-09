import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API functions
export const sendMessage = async (messageData) => {
  try {
    const response = await api.post('/messages', messageData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to send message');
  }
};

export const getChatHistory = async (sessionId, limit = 20) => {
  try {
    const response = await api.get(`/messages/${sessionId}?limit=${limit}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to fetch chat history');
  }
};

export const getChatStats = async (sessionId) => {
  try {
    const response = await api.get(`/messages/stats/${sessionId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to fetch chat statistics');
  }
};

export const testGeminiConnection = async () => {
  try {
    const response = await api.get('/gemini/health');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to test Gemini connection');
  }
};

export const directGeminiChat = async (messageData) => {
  try {
    const response = await api.post('/gemini/chat', messageData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to chat with Gemini');
  }
};

// Health check
export const checkServerHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Server is not responding');
  }
};

export default api;
