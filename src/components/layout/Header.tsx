'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Github } from 'lucide-react';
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
          ? 'bg-[#10120d]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-[#08090d]/40 backdrop-blur-sm',
        className
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-16 min-h-[64px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 group flex-shrink-0"
            onClick={() => handleAnchorClick('#')}
          >
            <div className="flex h-8 w-8 items-center justify-center bg-[#b7ff55] transition-transform duration-200 group-hover:rotate-6">
              <span className="font-mono text-sm font-bold text-[#11130e]">p/</span>
            </div>
            <span className="font-heading text-xl font-bold tracking-[-0.04em] text-[#f7f3eb] transition-colors duration-200 group-hover:text-[#b7ff55] sm:text-2xl">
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
                  'text-sm font-medium text-[#b9bcb4] hover:text-[#f7f3eb] transition-colors duration-200',
                  'relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5',
                  'after:bg-[#b7ff55] after:transition-all after:duration-300 hover:after:w-full'
                )}
                onClick={() => !item.external && handleAnchorClick(item.href)}
                {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            <Link
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group inline-flex items-center space-x-2 border border-white/20 px-4 py-2',
                'text-sm text-[#f7f3eb] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b7ff55] hover:text-[#b7ff55]'
              )}
            >
              <span className="font-medium">GitHub</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 text-[#f7f3eb] transition-colors duration-200 hover:border-[#b7ff55] touch:active:scale-95"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="border-b border-white/10 bg-[#10120d]/95 backdrop-blur-md md:hidden"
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
                    className="flex min-h-[44px] items-center px-4 py-3 text-[#b9bcb4] transition-all duration-200 hover:bg-white/5 hover:text-[#b7ff55] touch:active:scale-95"
                    onClick={() => !item.external && handleAnchorClick(item.href)}
                    {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center space-x-3 border-t border-white/10 pt-4">
                <Link
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'group flex-1 inline-flex min-h-[44px] items-center justify-center space-x-2 border border-white/20 px-4 py-3',
                    'text-[#f7f3eb] transition-all duration-300 hover:border-[#b7ff55] hover:text-[#b7ff55] touch:active:scale-95'
                  )}
                  onClick={closeMobileMenu}
                >
                  <Github className="h-4 w-4" />
                  <span className="font-medium">View on GitHub</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
