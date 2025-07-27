'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface TouchOptimizedProps {
  children: React.ReactNode;
  className?: string;
  minTouchTarget?: boolean;
  reducedMotion?: boolean;
}

/**
 * TouchOptimized component that ensures proper touch interactions
 * and accessibility for mobile devices
 */
export function TouchOptimized({
  children,
  className,
  minTouchTarget = true,
  reducedMotion = false
}: TouchOptimizedProps) {
  return (
    <div
      className={cn(
        // Ensure minimum touch target size
        minTouchTarget && 'min-h-[44px] min-w-[44px]',
        // Reduce motion for users who prefer it
        reducedMotion && 'motion-reduce:transform-none motion-reduce:transition-none',
        // Improve touch feedback
        'touch:active:scale-95 touch:transition-transform touch:duration-150',
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * TouchButton component optimized for mobile interactions
 */
interface TouchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function TouchButton({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: TouchButtonProps) {
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary/90 active:bg-primary/80',
    secondary: 'bg-surface border border-border text-text-primary hover:bg-gray-50 active:bg-gray-100',
    ghost: 'text-text-primary hover:bg-gray-100 active:bg-gray-200'
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm min-h-[36px]',
    md: 'px-4 py-3 text-base min-h-[44px]',
    lg: 'px-6 py-4 text-lg min-h-[48px]'
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        // Touch optimizations
        'touch:active:scale-95 touch:transition-transform touch:duration-150',
        'motion-reduce:transform-none motion-reduce:transition-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * TouchLink component optimized for mobile interactions
 */
interface TouchLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  external?: boolean;
}

export function TouchLink({
  className,
  children,
  external,
  ...props
}: TouchLinkProps) {
  return (
    <a
      className={cn(
        'inline-flex items-center justify-center min-h-[44px] min-w-[44px]',
        'transition-all duration-200 rounded-lg',
        'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
        'touch:active:scale-95 touch:transition-transform touch:duration-150',
        'motion-reduce:transform-none motion-reduce:transition-none',
        className
      )}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    >
      {children}
    </a>
  );
}