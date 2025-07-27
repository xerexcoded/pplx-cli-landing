'use client';

import React from 'react';
import {
  Download,
  Terminal,
  Package,
  GitBranch,
  Shield,
  Settings,
  FolderPlus,
  Search,
  Play,
  CheckCircle
} from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import { installationSteps } from '@/data/site-config';

interface InstallationStepProps {
  step: typeof installationSteps[0];
}

function InstallationStep({ step }: InstallationStepProps) {
  const getStepIcon = () => {
    switch (step.type) {
      case 'primary':
        return <Package className="w-5 h-5" />;
      case 'alternative':
        return <GitBranch className="w-5 h-5" />;
      case 'verification':
        return <Shield className="w-5 h-5" />;
      case 'setup':
        return step.step === 4 ? <Settings className="w-5 h-5" /> : <FolderPlus className="w-5 h-5" />;
      case 'usage':
        return <Search className="w-5 h-5" />;
      default:
        return <Terminal className="w-5 h-5" />;
    }
  };

  return (
    <div className="flex items-start gap-4">
      {/* Step number and icon */}
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary border-2 border-primary/20 flex-shrink-0">
        {getStepIcon()}
      </div>

      {/* Step content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium text-text-secondary">
            Step {step.step}
          </span>
          {step.type === 'alternative' && (
            <span className="px-2 py-1 text-xs font-medium bg-warning/10 text-warning rounded-full">
              Alternative
            </span>
          )}
        </div>

        <h3 className="heading-4 mb-2">{step.title}</h3>
        <p className="body-text text-text-secondary mb-4">
          {step.description}
        </p>
      </div>
    </div>
  );
}

export function InstallationSection() {
  // Combine all commands into a single block for better visibility
  const allCommands = installationSteps
    .filter(step => step.command)
    .map(step => `# ${step.title}\n${step.command}`)
    .join('\n\n');

  return (
    <section id="installation" className="section bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            <Download className="w-4 h-4" />
            Get Started
          </div>
          <h2 className="heading-2 mb-4">
            Installation Guide
          </h2>
          <p className="body-text text-text-secondary max-w-2xl mx-auto">
            Get up and running with pplx-cli in minutes. Follow our step-by-step guide to install,
            configure, and start searching with lightning-fast RAG capabilities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Installation steps */}
          <div className="space-y-6 lg:space-y-8">
            <h3 className="heading-3 mb-4 lg:mb-6">Step-by-Step Instructions</h3>

            {installationSteps.map((step, index) => (
              <div key={step.step}>
                <InstallationStep step={step} />
                {index < installationSteps.length - 1 && (
                  <div className="ml-6 mt-4 mb-8 w-0.5 h-8 bg-border"></div>
                )}
              </div>
            ))}

            {/* Quick start cards */}
            <div className="mt-12 space-y-6">
              <h3 className="heading-3">Quick Start Options</h3>

              <div className="grid gap-4">
                <div className="p-4 bg-surface rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Download className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="heading-4">Quick Install</h4>
                      <p className="body-text-sm text-text-secondary">Get started immediately</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-surface rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-success/10 text-success">
                      <Play className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="heading-4">Quick Setup</h4>
                      <p className="body-text-sm text-text-secondary">Initialize and start searching</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-surface rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                      <Settings className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="heading-4">Migration Helper</h4>
                      <p className="body-text-sm text-text-secondary">Migrate from existing tools</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Command terminal */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-large">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-3 sm:px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex items-center gap-2 ml-2 sm:ml-4 min-w-0">
                  <Terminal className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-400 font-mono truncate">pplx-cli installation</span>
                </div>
                <div className="ml-auto flex-shrink-0">
                  <CopyButton
                    text={allCommands}
                    variant="ghost"
                    size="sm"
                    className="text-gray-400 hover:text-gray-100 hover:bg-gray-700"
                  />
                </div>
              </div>

              {/* Terminal content */}
              <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                {installationSteps.map((step) => (
                  <div key={step.step} className="mb-6 last:mb-0">
                    {/* Comment line */}
                    <div className="text-gray-400 mb-2">
                      # {step.title}
                    </div>

                    {/* Command line */}
                    {step.command && (
                      <div className="flex items-center group">
                        <span className="text-green-400 mr-2">$</span>
                        <span className="text-gray-100 flex-1">{step.command}</span>
                        <CopyButton
                          text={step.command}
                          variant="ghost"
                          size="sm"
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-100 hover:bg-gray-800"
                        />
                      </div>
                    )}

                    {/* Output simulation for some commands */}
                    {step.type === 'verification' && (
                      <div className="text-gray-400 mt-1 ml-4">
                        perplexity version 1.2.3
                      </div>
                    )}

                    {step.type === 'setup' && step.step === 4 && (
                      <div className="text-gray-400 mt-1 ml-4">
                        ✓ Workspace initialized successfully
                        <br />
                        ✓ API key configured
                      </div>
                    )}

                    {step.type === 'setup' && step.step === 5 && (
                      <div className="text-gray-400 mt-1 ml-4">
                        ✓ Indexing 1,247 documents...
                        <br />
                        ✓ RAG index created successfully
                      </div>
                    )}

                    {step.type === 'usage' && (
                      <div className="text-gray-400 mt-1 ml-4">
                        🔍 Found 12 relevant results in 89ms
                        <br />
                        📄 Top result: &quot;Introduction to Machine Learning&quot;
                      </div>
                    )}
                  </div>
                ))}

                {/* Success message */}
                <div className="mt-8 p-4 bg-green-900/20 border border-green-700 rounded-lg">
                  <div className="flex items-center gap-2 text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    <span className="font-medium">Installation Complete!</span>
                  </div>
                  <div className="text-green-300 text-sm mt-1">
                    You&apos;re ready to start using pplx-cli with lightning-fast RAG search.
                  </div>
                </div>
              </div>
            </div>

            {/* Help section */}
            <div className="mt-6 p-6 bg-surface rounded-lg border border-border">
              <h3 className="heading-4 mb-3">Need Help?</h3>
              <p className="body-text-sm text-text-secondary mb-4">
                Having trouble with installation? Check out our comprehensive documentation or get help from the community.
              </p>
              <div className="space-y-2">
                <a
                  href="https://github.com/xerexcoded/pplx-cli/wiki"
                  className="block text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  📚 Documentation
                </a>
                <a
                  href="https://github.com/xerexcoded/pplx-cli/issues"
                  className="block text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  🐛 Report Issues
                </a>
                <a
                  href="https://github.com/xerexcoded/pplx-cli/discussions"
                  className="block text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  💬 Community Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}