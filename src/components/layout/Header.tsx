'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Star, Github } from 'lucide-react';
import { siteConfig, navItems } from '@/data/site-config';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside or on link
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Handle smooth scroll for anchor links
  const handleAnchorClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    closeMobileMenu();
  };

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled || isMobileMenuOpen
          ? 'bg-surface/95 backdrop-blur-md border-b border-border shadow-soft'
          : 'bg-transparent',
        className
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 min-h-[64px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 group flex-shrink-0"
            onClick={() => handleAnchorClick('#')}
          >
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 via-blue-600 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-md">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-heading text-lg sm:text-xl font-bold text-text-primary group-hover:text-primary transition-colors duration-200 truncate">
              {siteConfig.title}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'text-text-secondary hover:text-primary transition-colors duration-200 font-medium',
                  'relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5',
                  'after:bg-primary after:transition-all after:duration-300 hover:after:w-full'
                )}
                onClick={() => !item.external && handleAnchorClick(item.href)}
                {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* GitHub Star Button - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group inline-flex items-center space-x-2 px-4 py-2 rounded-lg',
                'bg-surface hover:bg-gradient-to-tr hover:from-blue-100/80 hover:via-blue-200/60 hover:to-cyan-100/80',
                'border border-border hover:border-blue-300',
                'text-text-primary transition-all duration-300',
                'shadow-soft hover:shadow-medium hover:-translate-y-0.5'
              )}
            >
              <Star className="w-4 h-4 text-text-primary group-hover:text-blue-700 transition-colors duration-300" />
              <span className="font-medium text-text-primary group-hover:text-blue-700 transition-colors duration-300">Star</span>
            </Link>

            <Link
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'inline-flex items-center justify-center w-10 h-10 rounded-lg',
                'bg-text-primary hover:bg-primary text-surface transition-all duration-200',
                'shadow-soft hover:shadow-medium hover:-translate-y-0.5'
              )}
              aria-label="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-surface transition-colors duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center touch:active:scale-95"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-text-primary" />
            ) : (
              <Menu className="w-6 h-6 text-text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-surface/95 backdrop-blur-md border-b border-border"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Navigation Links */}
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block px-4 py-3 text-text-secondary hover:text-primary hover:bg-background rounded-lg transition-all duration-200 font-medium min-h-[44px] flex items-center touch:active:scale-95"
                    onClick={() => !item.external && handleAnchorClick(item.href)}
                    {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile GitHub Buttons */}
              <div className="flex items-center space-x-3 pt-4 border-t border-border">
                <Link
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'group flex-1 inline-flex items-center justify-center space-x-2 px-4 py-3 rounded-lg',
                    'bg-surface hover:bg-gradient-to-tr hover:from-blue-100/80 hover:via-blue-200/60 hover:to-cyan-100/80',
                    'border border-border hover:border-blue-300',
                    'text-text-primary transition-all duration-300',
                    'shadow-soft hover:shadow-medium min-h-[44px] touch:active:scale-95'
                  )}
                  onClick={closeMobileMenu}
                >
                  <Star className="w-4 h-4 text-text-primary group-hover:text-blue-700 transition-colors duration-300" />
                  <span className="font-medium text-text-primary group-hover:text-blue-700 transition-colors duration-300">Star on GitHub</span>
                </Link>

                <Link
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex items-center justify-center w-12 h-12 rounded-lg',
                    'bg-text-primary hover:bg-primary text-surface transition-all duration-200',
                    'shadow-soft hover:shadow-medium min-h-[44px] min-w-[44px] touch:active:scale-95'
                  )}
                  onClick={closeMobileMenu}
                  aria-label="View on GitHub"
                >
                  <Github className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}