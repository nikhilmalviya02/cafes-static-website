import React from 'react';
import { Coffee, ArrowRight } from 'lucide-react';

const Hero = ({ darkMode }) => {
  const scrollToMenu = () => {
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Cozy cafe interior"
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 ${darkMode ? 'bg-black/70' : 'bg-black/50'
          }`}></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          {/* Coffee Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-full animate-bounce-slow">
              <Coffee className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-cafe">
            Fresh Coffee
            <span className="block text-cafe-gold">Cozy Vibes</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the perfect blend of artisanal coffee, warm atmosphere, and unforgettable moments at Cozy Corner Cafe
          </p>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToMenu}
              className="group px-8 py-4 bg-gradient-to-r from-cafe-brown to-cafe-gold text-white font-semibold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <span>View Menu</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transform hover:scale-105 transition-all duration-300"
            >
              Visit Us Today
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-12 grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-cafe-gold">15+</div>
              <div className="text-white/80 text-sm">Coffee Varieties</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cafe-gold">24/7</div>
              <div className="text-white/80 text-sm">Open Hours</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cafe-gold">100%</div>
              <div className="text-white/80 text-sm">Fresh Daily</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
