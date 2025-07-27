import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

// Typography utility functions
export const typography = {
  hero: "font-heading text-hero text-text-primary",
  h1: "font-heading text-h1 text-text-primary",
  h2: "font-heading text-h2 text-text-primary", 
  h3: "font-heading text-h3 text-text-primary",
  h4: "font-heading text-h4 text-text-primary",
  body: "font-sans text-body text-text-primary",
  bodySmall: "font-sans text-body-sm text-text-secondary",
  code: "font-mono text-code",
} as const;

// Button utility functions
export const button = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  base: "btn",
} as const;

// Card utility functions
export const card = {
  base: "card",
  hover: "card hover:shadow-medium hover:-translate-y-1",
} as const;

// Animation utility functions
export const animations = {
  fadeIn: "animate-fade-in",
  slideUp: "animate-slide-up",
  scaleIn: "animate-scale-in",
} as const;

// Spacing utility functions
export const spacing = {
  section: "py-section",
  component: "mb-component",
} as const;

// Helper function to generate consistent component classes
export function createComponentClasses(base: string, variants?: Record<string, string>) {
  return {
    base,
    ...variants,
  };
}