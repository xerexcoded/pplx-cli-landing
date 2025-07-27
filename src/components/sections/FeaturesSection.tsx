'use client';

import { motion } from 'framer-motion';
import { 
  Zap, 
  Brain, 
  Shield, 
  Rocket, 
  Database, 
  Terminal, 
  Layers, 
  Gauge, 
  Workflow,
  LucideIcon 
} from 'lucide-react';
import { features } from '@/data/site-config';

// Icon mapping for dynamic icon rendering
const iconMap: Record<string, LucideIcon> = {
  Zap,
  Brain,
  Shield,
  Rocket,
  Database,
  Terminal,
  Layers,
  Gauge,
  Workflow,
};

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  highlight?: boolean;
  index: number;
}

const FeatureCard = ({ icon, title, description, highlight, index }: FeatureCardProps) => {
  const IconComponent = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        y: -4,
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      className={`
        group relative bg-surface border border-border rounded-xl p-6 
        transition-all duration-300 ease-out
        hover:shadow-medium hover:border-primary/20
        ${highlight ? 'ring-2 ring-primary/10 bg-gradient-to-br from-primary/5 to-secondary/5' : ''}
      `}
      style={{ boxShadow: 'var(--shadow-soft)' }}
    >
      {/* Highlight badge for featured items */}
      {highlight && (
        <div className="absolute -top-2 -right-2">
          <div className="bg-gradient-to-r from-primary to-secondary text-white text-xs font-medium px-2 py-1 rounded-full">
            Featured
          </div>
        </div>
      )}

      {/* Icon */}
      <div className={`
        relative inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4
        transition-all duration-300 ease-out overflow-hidden
        ${highlight 
          ? 'bg-gray-100 text-gray-700 border border-gray-200 group-hover:scale-110 group-hover:border-blue-300' 
          : 'bg-gray-100 text-gray-700 border border-gray-200 group-hover:scale-110 group-hover:border-blue-300'
        }
      `}>
        {/* Futuristic blue gradient overlay for hover - now applies to all cards */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/80 via-blue-200/60 to-cyan-100/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Icon with proper z-index to stay visible */}
        <div className="relative z-10">
          {IconComponent && <IconComponent size={24} strokeWidth={2} className="
            transition-colors duration-300 text-gray-700 group-hover:text-blue-700
          " />}
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className="heading-3 mb-3 text-text-primary group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="body-text text-text-secondary leading-relaxed">
          {description}
        </p>
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  );
};

export const FeaturesSection = () => {
  return (
    <section id="features" className="section bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="heading-2 mb-4 text-text-primary">
            Powerful Features for Modern Workflows
          </h2>
          <p className="body-text text-text-secondary max-w-2xl mx-auto">
            Experience the next generation of command-line search with advanced RAG capabilities, 
            lightning-fast performance, and complete privacy protection.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              highlight={feature.highlight}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 rounded-full border border-primary/20">
            <Zap size={16} className="text-primary" />
            <span className="body-text-sm font-medium text-text-primary">
              Ready to experience 10x faster search?
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};