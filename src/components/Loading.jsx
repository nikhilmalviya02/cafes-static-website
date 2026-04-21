import React from 'react';
import { Coffee } from 'lucide-react';

const Loading = ({ darkMode }) => {
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${
      darkMode ? 'bg-gray-900' : 'bg-white'
    }`}>
      <div className="text-center">
        {/* Coffee Icon Animation */}
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-cafe-brown to-cafe-gold rounded-full animate-pulse"></div>
            <div className="absolute inset-2 bg-gradient-to-br from-cafe-brown to-cafe-gold rounded-full flex items-center justify-center animate-bounce-slow">
              <Coffee className="w-12 h-12 text-white" />
            </div>
          </div>
          
          {/* Steam Animation */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-1">
              <div className="w-1 h-8 bg-cafe-gold/30 rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1 h-6 bg-cafe-gold/30 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
              <div className="w-1 h-10 bg-cafe-gold/30 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-4">
          <h2 className={`text-2xl font-bold font-cafe ${
            darkMode ? 'text-white' : 'text-cafe-brown'
          }`}>
            Brewing Something Special
          </h2>
          
          <div className="flex justify-center space-x-2">
            <div className={`w-3 h-3 rounded-full animate-bounce ${
              darkMode ? 'bg-cafe-gold' : 'bg-cafe-brown'
            }`} style={{ animationDelay: '0ms' }}></div>
            <div className={`w-3 h-3 rounded-full animate-bounce ${
              darkMode ? 'bg-cafe-gold' : 'bg-cafe-brown'
            }`} style={{ animationDelay: '150ms' }}></div>
            <div className={`w-3 h-3 rounded-full animate-bounce ${
              darkMode ? 'bg-cafe-gold' : 'bg-cafe-brown'
            }`} style={{ animationDelay: '300ms' }}></div>
          </div>

          <p className={`text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Please wait while we prepare your experience...
          </p>
        </div>

        {/* Coffee Beans Animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-2 h-2 bg-cafe-gold/20 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-cafe-brown/20 rounded-full animate-pulse" style={{ animationDelay: '500ms' }}></div>
          <div className="absolute bottom-40 left-20 w-2 h-2 bg-cafe-gold/20 rounded-full animate-pulse" style={{ animationDelay: '1000ms' }}></div>
          <div className="absolute bottom-20 right-10 w-3 h-3 bg-cafe-brown/20 rounded-full animate-pulse" style={{ animationDelay: '1500ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
