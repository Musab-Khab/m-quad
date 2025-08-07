import React from 'react';
import Logo3D from './Logo3D';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Ambient lighting effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500 rounded-full opacity-10 blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-400 rounded-full opacity-5 blur-2xl animate-pulse delay-2000"></div>

      <div className="text-center relative z-10 max-w-6xl mx-auto px-4">
        {/* 3D Logo */}
        <Logo3D />

        {/* Agency name and tagline */}
        <div className="mt-12">
          <h1 className="text-6xl md:text-8xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 relative mb-4">
            M QUAD
            <div className="absolute inset-0 text-6xl md:text-8xl font-bold tracking-wider text-cyan-400 opacity-30 blur-sm">
              M QUAD
            </div>
          </h1>
          
          <div className="text-xl md:text-2xl text-gray-300 mb-8 tracking-[0.2em] opacity-90">
            TECH AGENCY
          </div>

          <div className="text-3xl md:text-4xl font-light text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-100 mb-12">
            Code. Design. Scale.
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="hero-button-primary group">
              Start Your Project
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-400/20 to-blue-500/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button className="hero-button-secondary">
              View Our Work
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;