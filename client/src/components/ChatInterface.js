import React, { useState, useEffect, useRef } from 'react';
import { Send, Mic, MicOff, Loader2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import MessageBubble from './MessageBubble';
import VoiceRecorder from './VoiceRecorder';
import DepressionLevelIndicator from './DepressionLevelIndicator';
import { sendMessage, getChatHistory } from '../services/api';

const ChatInterface = ({ sessionId, userId, onGoHome }) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentDepressionLevel, setCurrentDepressionLevel] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    loadChatHistory();
  }, [sessionId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadChatHistory = async () => {
    try {
      const response = await getChatHistory(sessionId);
      if (response.success) {
        setMessages(response.data);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      toast.error('Failed to load chat history');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = inputText.trim();
    setInputText('');
    setIsLoading(true);

    // Add user message to chat
    const userMsg = {
      id: Date.now(),
      type: 'user',
      content: userMessage,
      timestamp: new Date(),
      depressionLevel: null,
      depressionScore: null
    };

    setMessages(prev => [...prev, userMsg]);

    try {
      const response = await sendMessage({
        message: userMessage,
        sessionId,
        userId,
        inputType: 'text'
      });

      if (response.success) {
        const aiMessage = {
          id: Date.now() + 1,
          type: 'ai',
          content: response.data.geminiResponse,
          timestamp: new Date(),
          depressionLevel: response.data.depressionLevel,
          depressionScore: response.data.depressionScore
        };

        setMessages(prev => [...prev, aiMessage]);
        setCurrentDepressionLevel(response.data.depressionLevel);
        
        toast.success('Message sent successfully');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = (transcribedText) => {
    setInputText(transcribedText);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startRecording = () => {
    setIsRecording(true);
  };

  const stopRecording = () => {
    setIsRecording(false);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-200px)] flex flex-col">
      {/* Header with Depression Level */}
      <div className="card p-4 mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Chat with AI Companion
          </h2>
          {currentDepressionLevel && (
            <DepressionLevelIndicator level={currentDepressionLevel} />
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-500 dark:text-gray-400 mb-4">
              Start a conversation by typing or using voice input
            </div>
            <div className="text-sm text-gray-400 dark:text-gray-500">
              Your AI companion is here to listen and provide support
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isLatest={message.id === messages[messages.length - 1]?.id}
            />
          ))
        )}
        
        {isLoading && (
          <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>AI is thinking...</span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="card p-4">
        <div className="flex space-x-3">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="input-field resize-none"
              rows="3"
              disabled={isLoading}
            />
            
            {isLoading && (
              <div className="absolute top-2 right-2">
                <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
              </div>
            )}
          </div>
          
          <div className="flex flex-col space-y-2">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isLoading}
              className={`p-3 rounded-lg transition-colors duration-200 ${
                isRecording 
                  ? 'bg-red-500 hover:bg-red-600 text-white recording-pulse' 
                  : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
              title={isRecording ? 'Stop recording' : 'Start voice recording'}
            >
              {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isLoading}
              className="btn-primary p-3"
              title="Send message"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        {/* Voice Recording Component */}
        {isRecording && (
          <VoiceRecorder
            onTranscription={handleVoiceInput}
            onStop={stopRecording}
          />
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
