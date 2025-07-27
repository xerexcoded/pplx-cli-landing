'use client';

import React from 'react';
import { 
  Zap, 
  FileText, 
  Target, 
  HardDrive,
  Brain,
  Database,
  Search,
  Shield
} from 'lucide-react';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { performanceMetrics, technicalFeatures } from '@/data/site-config';
import { cn } from '@/lib/utils';

const iconMap = {
  Zap,
  FileText,
  Target,
  HardDrive,
  Brain,
  Database,
  Search,
  Shield
};

interface PerformanceMetricsGridProps {
  className?: string;
}

function PerformanceMetricsGrid({ className }: PerformanceMetricsGridProps) {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6", className)}>
      {performanceMetrics.map((metric) => {
        const IconComponent = iconMap[metric.icon as keyof typeof iconMap];
        
        return (
          <div
            key={metric.id}
            className={cn(
              "group card text-center p-6 transition-all duration-300 hover:scale-105",
              metric.highlight && "ring-2 ring-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5"
            )}
          >
            <div className="flex justify-center mb-4">
              <div className="relative p-3 rounded-full bg-gray-100 border border-gray-200 transition-all duration-300 overflow-hidden group-hover:border-blue-300">
                {/* Futuristic blue gradient overlay for hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/80 via-blue-200/60 to-cyan-100/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Icon with proper z-index to stay visible */}
                <div className="relative z-10">
                  <IconComponent className="w-6 h-6 text-gray-700 group-hover:text-blue-700 transition-colors duration-300" />
                </div>
              </div>
            </div>
            
            <div className="mb-2">
              <AnimatedCounter
                value={metric.value}
                suffix={metric.unit}
                size="xl"
                color={metric.highlight ? "primary" : "default"}
                className="font-mono"
              />
            </div>
            
            <h3 className="heading-4 mb-2 text-text-primary group-hover:text-blue-700 transition-colors duration-300">{metric.label}</h3>
            <p className="body-text-sm text-text-secondary">{metric.description}</p>
          </div>
        );
      })}
    </div>
  );
}

interface TechnicalFeaturesProps {
  className?: string;
}

function TechnicalFeatures({ className }: TechnicalFeaturesProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6", className)}>
      {technicalFeatures.map((feature) => {
        const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
        
        return (
          <div
            key={feature.id}
            className="group card p-6 hover:shadow-medium transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="relative p-2 rounded-lg bg-gray-100 border border-gray-200 flex-shrink-0 transition-all duration-300 overflow-hidden group-hover:border-blue-300">
                {/* Futuristic blue gradient overlay for hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/80 via-blue-200/60 to-cyan-100/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Icon with proper z-index to stay visible */}
                <div className="relative z-10">
                  <IconComponent className="w-5 h-5 text-gray-700 group-hover:text-blue-700 transition-colors duration-300" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="heading-4 text-text-primary group-hover:text-blue-700 transition-colors duration-300">{feature.title}</h3>
                  <span className="px-2 py-1 text-xs font-medium bg-secondary/10 text-secondary rounded-full">
                    {feature.category}
                  </span>
                </div>
                <p className="body-text-sm text-text-secondary">{feature.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function RAGShowcaseSection() {
  return (
    <section id="rag-showcase" className="section bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">
            RAG Technology Excellence
          </h2>
          <p className="body-text text-text-secondary max-w-3xl mx-auto">
            Experience the power of Retrieval Augmented Generation with cutting-edge performance metrics 
            and advanced technical features that set pplx-cli apart from traditional search solutions.
          </p>
        </div>

        {/* Performance Metrics */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="heading-3 mb-4">Performance That Speaks</h3>
            <p className="body-text text-text-secondary max-w-2xl mx-auto">
              Search through 10,000+ documents in under 100ms with industry-leading accuracy and efficiency.
            </p>
          </div>
          <PerformanceMetricsGrid />
        </div>

        {/* Technical Features */}
        <div>
          <div className="text-center mb-12">
            <h3 className="heading-3 mb-4">Technical Excellence</h3>
            <p className="body-text text-text-secondary max-w-2xl mx-auto">
              Built on state-of-the-art technologies for superior semantic understanding and lightning-fast performance.
            </p>
          </div>
          <TechnicalFeatures />
        </div>
      </div>
    </section>
  );
}