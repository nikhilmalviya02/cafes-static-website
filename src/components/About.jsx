import React from 'react';
import { Heart, Award, Users, Coffee } from 'lucide-react';

const About = ({ darkMode }) => {
  const features = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every cup is crafted with passion and attention to detail'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We source only the finest beans and ingredients'
    },
    {
      icon: Users,
      title: 'Community Hub',
      description: 'A welcoming space for friends, work, and relaxation'
    },
    {
      icon: Coffee,
      title: 'Expert Baristas',
      description: 'Trained professionals dedicated to perfect coffee'
    }
  ];

  return (
    <section id="about" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 font-cafe ${darkMode ? 'text-white' : 'text-cafe-brown'
            }`}>
            About Cozy Corner Cafe
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
            Welcome to your neighborhood sanctuary where exceptional coffee meets warm hospitality
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <div className="space-y-6 animate-slide-up">
            <div>
              <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-cafe-brown'
                }`}>
                Our Story
              </h3>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                Founded in 2020, Cozy Corner Cafe began as a dream to create a space where coffee lovers could gather, work, and connect. What started as a small corner shop has grown into a beloved community hub, serving thousands of satisfied customers each week.
              </p>
            </div>

            <div>
              <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-cafe-brown'
                }`}>
                Our Philosophy
              </h3>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                We believe that great coffee is more than just a beverage - it's an experience. That's why we carefully select our beans, roast them in-house, and train our baristas to perfect every cup. Our commitment to quality extends to everything we do, from our freshly baked pastries to our warm, inviting atmosphere.
              </p>
            </div>

            <div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-cafe-cream'
              }`}>
              <blockquote className={`text-lg italic font-cafe ${darkMode ? 'text-gray-200' : 'text-cafe-brown'
                }`}>
                "Coffee is a language in itself. We're here to help you speak it fluently."
              </blockquote>
              <p className={`mt-2 font-semibold ${darkMode ? 'text-cafe-gold' : 'text-cafe-light'
                }`}>
                - Sarah Johnson, Founder
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Our cafe interior"
              className="rounded-lg shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-cafe-brown to-cafe-gold rounded-full flex items-center justify-center shadow-lg">
              <Coffee className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`p-6 rounded-lg text-center transform hover:scale-105 transition-all duration-300 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-cafe-cream hover:bg-cafe-gold/20'
                  } animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cafe-brown to-cafe-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-cafe-brown'
                  }`}>
                  {feature.title}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className={`inline-flex rounded-lg p-1 ${darkMode ? 'bg-gray-700' : 'bg-cafe-cream'
            }`}>
            <div className="grid grid-cols-3 gap-8 px-8 py-6">
              <div>
                <div className="text-3xl font-bold text-cafe-gold">50K+</div>
                <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  Happy Customers
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cafe-gold">15+</div>
                <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  Coffee Varieties
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cafe-gold">4.9</div>
                <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  Customer Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
