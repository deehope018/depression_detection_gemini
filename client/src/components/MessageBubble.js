import React from 'react';
import { User, Bot, Clock } from 'lucide-react';

const MessageBubble = ({ message, isLatest }) => {
  const isUser = message.type === 'user';
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  const getDepressionLevelColor = (level) => {
    const colors = {
      none: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      mild: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      moderate: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      severe: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[level] || colors.mild;
  };

  const getDepressionLevelText = (level) => {
    const texts = {
      none: 'No Depression',
      mild: 'Mild Depression',
      moderate: 'Moderate Depression',
      severe: 'Severe Depression'
    };
    return texts[level] || 'Unknown';
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[70%] ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`flex items-start space-x-2 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
          {/* Avatar */}
          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isUser 
              ? 'bg-primary-600 text-white' 
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}>
            {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
          </div>

          {/* Message Content */}
          <div className={`flex-1 ${isUser ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block p-3 rounded-lg ${
              isUser 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
            }`}>
              <div className="whitespace-pre-wrap break-words">
                {message.content}
              </div>
            </div>

            {/* Message Metadata */}
            <div className={`flex items-center space-x-2 mt-1 text-xs text-gray-500 dark:text-gray-400 ${
              isUser ? 'justify-end' : 'justify-start'
            }`}>
              <Clock className="h-3 w-3" />
              <span>{timestamp}</span>
              
              {/* Depression Level Indicator (for AI messages) */}
              {!isUser && message.depressionLevel && (
                <>
                  <span>•</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDepressionLevelColor(message.depressionLevel)}`}>
                    {getDepressionLevelText(message.depressionLevel)}
                  </span>
                  {message.depressionScore && (
                    <>
                      <span>•</span>
                      <span className="text-xs">
                        Score: {message.depressionScore}
                      </span>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
