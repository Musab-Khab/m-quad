import React from 'react';
import { Users, Target, Award, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-4">
            About M Quad
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We are a cutting-edge tech agency dedicated to transforming businesses through innovative digital solutions.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white mb-6">
              Pioneering the Future of Technology
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              At M Quad, we combine creativity with cutting-edge technology to deliver exceptional digital experiences. 
              Our team of experts specializes in creating scalable solutions that drive business growth and innovation.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              From web development to AI implementation, we're committed to staying ahead of the curve and 
              delivering results that exceed expectations.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <div className="flex items-center space-x-2 text-cyan-400">
                <Zap className="w-5 h-5" />
                <span>Innovation First</span>
              </div>
              <div className="flex items-center space-x-2 text-cyan-400">
                <Target className="w-5 h-5" />
                <span>Results Driven</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="service-card text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">50+</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div className="service-card text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">25+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div className="service-card text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">5+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div className="service-card text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
              <div className="text-gray-400">Support</div>
            </div>
          </div>
        </div>

        {/* Team Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="service-icon-container mx-auto mb-4">
              <Users className="service-icon" />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">Collaborative</h4>
            <p className="text-gray-400">We work closely with our clients to understand their vision and bring it to life.</p>
          </div>
          <div className="text-center">
            <div className="service-icon-container mx-auto mb-4">
              <Target className="service-icon" />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">Focused</h4>
            <p className="text-gray-400">Every project is approached with precision and attention to detail.</p>
          </div>
          <div className="text-center">
            <div className="service-icon-container mx-auto mb-4">
              <Award className="service-icon" />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">Excellence</h4>
            <p className="text-gray-400">We strive for perfection in every aspect of our work.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;