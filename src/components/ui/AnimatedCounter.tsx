'use client';

import React from 'react';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { cn } from '@/lib/utils';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  decimals?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'success' | 'default';
}

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 2000,
  decimals = 0,
  className,
  size = 'md',
  color = 'default'
}: AnimatedCounterProps) {
  const { ref, displayValue, isAnimating } = useAnimatedCounter({
    end: value,
    duration,
    suffix,
    prefix,
    decimals
  });

  const sizeClasses = {
    sm: 'text-lg font-medium',
    md: 'text-2xl font-semibold',
    lg: 'text-3xl font-bold',
    xl: 'text-4xl font-bold'
  };

  const colorClasses = {
    primary: 'text-primary-600',
    secondary: 'text-secondary-600',
    success: 'text-success',
    default: 'text-text-primary'
  };

  return (
    <span
      ref={ref}
      className={cn(
        'inline-block tabular-nums transition-all duration-300',
        sizeClasses[size],
        colorClasses[color],
        isAnimating && 'animate-counter',
        className
      )}
      aria-live="polite"
      aria-label={`Counter showing ${displayValue}`}
    >
      {displayValue}
    </span>
  );
}

// Preset counter components for common use cases
export function MetricCounter({
  value,
  label,
  suffix,
  className
}: {
  value: number;
  label: string;
  suffix?: string;
  className?: string;
}) {
  return (
    <div className={cn('text-center', className)}>
      <AnimatedCounter
        value={value}
        suffix={suffix}
        size="xl"
        color="primary"
        className="block"
      />
      <p className="text-body-sm text-text-secondary mt-2">{label}</p>
    </div>
  );
}

export function PerformanceCounter({
  value,
  unit,
  description,
  className
}: {
  value: number;
  unit: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <AnimatedCounter
        value={value}
        suffix={unit}
        size="lg"
        color="success"
        className="font-mono"
      />
      <span className="text-body text-text-secondary">{description}</span>
    </div>
  );
}