import React, { useState, useEffect } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const VoiceRecorder = ({ onTranscription, onStop }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    // Check if Web Speech API is supported
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
      toast.error('Voice recording is not supported in this browser');
      return;
    }

    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognitionInstance = new SpeechRecognition();
    
    recognitionInstance.continuous = true;
    recognitionInstance.interimResults = true;
    recognitionInstance.lang = 'en-US';

    recognitionInstance.onstart = () => {
      setIsRecording(true);
      setTranscript('');
      toast.success('Voice recording started');
    };

    recognitionInstance.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      setTranscript(finalTranscript + interimTranscript);
    };

    recognitionInstance.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
      
      if (event.error === 'no-speech') {
        toast.error('No speech detected. Please try again.');
      } else if (event.error === 'audio-capture') {
        toast.error('Microphone access denied. Please allow microphone access.');
      } else {
        toast.error('Voice recognition error. Please try again.');
      }
    };

    recognitionInstance.onend = () => {
      setIsRecording(false);
      if (transcript.trim()) {
        onTranscription(transcript.trim());
        toast.success('Voice recording completed');
      }
      onStop();
    };

    setRecognition(recognitionInstance);

    // Start recording immediately
    try {
      recognitionInstance.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      toast.error('Failed to start voice recording');
      onStop();
    }

    // Cleanup function
    return () => {
      if (recognitionInstance) {
        recognitionInstance.stop();
      }
    };
  }, [onTranscription, onStop]);

  const stopRecording = () => {
    if (recognition) {
      recognition.stop();
    }
  };

  if (!isSupported) {
    return (
      <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
        <div className="flex items-center space-x-2 text-red-700 dark:text-red-300">
          <AlertCircle className="h-5 w-5" />
          <span className="text-sm">
            Voice recording is not supported in this browser. Please use a modern browser like Chrome, Edge, or Safari.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      {/* Recording Status */}
      <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-red-700 dark:text-red-300">
            Recording...
          </span>
        </div>
        
        <button
          onClick={stopRecording}
          className="btn-secondary text-sm"
        >
          Stop Recording
        </button>
      </div>

      {/* Live Transcript */}
      {transcript && (
        <div className="p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Live transcript:
          </div>
          <div className="text-gray-900 dark:text-gray-100">
            {transcript}
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Speak clearly into your microphone. The recording will automatically stop when you pause speaking.
      </div>
    </div>
  );
};

export default VoiceRecorder;
