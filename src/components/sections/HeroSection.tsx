'use client';

import React from 'react';
import { Github, ArrowRight } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import { siteConfig } from '@/data/site-config';

export function HeroSection() {
  const installCommand = 'pip install pplx-cli';

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 animate-gradient-shift">
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
      </div>
      
      {/* Floating elements for visual interest */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-float-slower" />
        <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-purple-200/20 rounded-full blur-3xl animate-float" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main title with PT Sans Narrow */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-6 animate-slide-up leading-tight">
            {siteConfig.title}
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200 px-4 sm:px-0">
            {siteConfig.description}
          </p>

          {/* Installation command with copy button */}
          <div className="mb-12 animate-slide-up animation-delay-400 px-4 sm:px-0">
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-3 sm:p-4 shadow-lg hover:shadow-xl transition-all duration-300 group max-w-full">
              <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                <div className="flex items-center space-x-2 min-w-0">
                  <span className="text-gray-500 font-mono text-sm flex-shrink-0">$</span>
                  <code className="font-mono text-gray-800 text-base sm:text-lg font-medium truncate">
                    {installCommand}
                  </code>
                </div>
                <CopyButton 
                  text={installCommand}
                  className="opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  size="md"
                  variant="ghost"
                />
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up animation-delay-600 px-4 sm:px-0">
            <button
              onClick={() => scrollToSection('features')}
              className="btn btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 group hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[200px]"
            >
              Get Started
              <ArrowRight 
                size={20} 
                className="ml-2 group-hover:translate-x-1 transition-transform duration-300" 
              />
            </button>
            
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 group hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[200px]"
            >
              <Github 
                size={20} 
                className="mr-2 group-hover:rotate-12 transition-transform duration-300" 
              />
              View on GitHub
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-scroll-indicator" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}