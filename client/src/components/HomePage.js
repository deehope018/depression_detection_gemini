import React from 'react';
import { MessageSquare, Mic, Heart, Shield, Brain, Users } from 'lucide-react';

const HomePage = ({ onStartChat }) => {
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Detection",
      description: "Advanced machine learning model to analyze your mental state"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Supportive Companion",
      description: "Get empathetic responses and coping strategies from Gemini AI"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Privacy Focused",
      description: "Your conversations are secure and confidential"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Professional Guidance",
      description: "Encourages seeking professional help when needed"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-4 bg-primary-100 dark:bg-primary-900 rounded-full">
            <Heart className="h-12 w-12 text-primary-600" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
          Depression Detection & Support
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Your AI-powered mental health companion. Share your thoughts through text or voice, 
          and receive personalized support and coping strategies.
        </p>
      </div>

      {/* Input Options */}
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Text-based Detection */}
        <div className="card p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <MessageSquare className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Text-based Detection
            </h3>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Type your thoughts and feelings. Our AI will analyze your text and provide 
            supportive responses with coping strategies.
          </p>
          
          <button
            onClick={() => onStartChat('text')}
            className="btn-primary w-full"
          >
            Start Text Chat
          </button>
        </div>

        {/* Voice-based Detection */}
        <div className="card p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <Mic className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Voice-based Detection
            </h3>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Speak your thoughts naturally. Our voice-to-text technology will convert 
            your speech and provide the same supportive analysis.
          </p>
          
          <button
            onClick={() => onStartChat('voice')}
            className="btn-primary w-full"
          >
            Start Voice Chat
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center mb-8">
          How It Works
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="flex justify-center">
                <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <div className="text-gray-600 dark:text-gray-400">
                    {feature.icon}
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Notice */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Shield className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                Important Notice
              </h3>
              <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                This application is designed to provide support and guidance, but it is not a 
                replacement for professional mental health care. If you're experiencing severe 
                depression or having thoughts of self-harm, please contact a mental health 
                professional or call a crisis hotline immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
