// Design tokens for consistent styling across the application

export const colors = {
  // Primary color palette
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6', // Main primary
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  
  // Secondary color palette
  secondary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1', // Main secondary
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
  },
  
  // Neutral colors
  background: '#fafafa',
  surface: '#ffffff',
  text: {
    primary: '#111827',
    secondary: '#6b7280',
    muted: '#9ca3af',
  },
  border: '#e5e7eb',
  
  // Code and syntax highlighting
  code: {
    bg: '#f3f4f6',
    border: '#e5e7eb',
    text: '#374151',
  },
  
  // Status colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
} as const;

export const typography = {
  // Font families
  fonts: {
    heading: ['var(--font-pt-sans-narrow)', 'sans-serif'],
    sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
    mono: ['var(--font-jetbrains-mono)', 'monospace'],
  },
  
  // Font sizes with line heights and weights
  sizes: {
    hero: {
      fontSize: '3.5rem',
      lineHeight: '1.1',
      fontWeight: '700',
    },
    h1: {
      fontSize: '2.25rem',
      lineHeight: '1.2',
      fontWeight: '600',
    },
    h2: {
      fontSize: '1.875rem',
      lineHeight: '1.3',
      fontWeight: '600',
    },
    h3: {
      fontSize: '1.5rem',
      lineHeight: '1.4',
      fontWeight: '500',
    },
    h4: {
      fontSize: '1.25rem',
      lineHeight: '1.5',
      fontWeight: '500',
    },
    body: {
      fontSize: '1rem',
      lineHeight: '1.6',
      fontWeight: '400',
    },
    'body-sm': {
      fontSize: '0.875rem',
      lineHeight: '1.5',
      fontWeight: '400',
    },
    code: {
      fontSize: '0.875rem',
      lineHeight: '1.4',
      fontWeight: '400',
    },
  },
} as const;

export const spacing = {
  // Layout spacing
  section: '5rem',
  component: '2rem',
  
  // Custom spacing values
  xs: '0.5rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
  '2xl': '4rem',
  '3xl': '5rem',
  '4xl': '6rem',
} as const;

export const shadows = {
  soft: '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
  medium: '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  large: '0 10px 40px -10px rgba(0, 0, 0, 0.1), 0 2px 10px -2px rgba(0, 0, 0, 0.04)',
} as const;

export const borderRadius = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  full: '9999px',
} as const;

export const animations = {
  durations: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },
  
  easings: {
    'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
    'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
    'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// Breakpoints for responsive design
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// Z-index scale
export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modal: 1040,
  popover: 1050,
  tooltip: 1060,
} as const;