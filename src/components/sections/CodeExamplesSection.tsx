'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TabGroup, type Tab } from '@/components/ui/TabGroup';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { codeExamples } from '@/data/site-config';
import { cn } from '@/lib/utils';
import type { BundledLanguage } from 'shiki';

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: string;
}

interface UserTypeExample {
  id: string;
  label: string;
  title: string;
  description: string;
  examples: CodeExample[];
}

export function CodeExamplesSection() {
  const [activeUserType, setActiveUserType] = useState(codeExamples[0]?.id || 'developers');
  const [activeExample, setActiveExample] = useState(0);

  // Create tabs for user types
  const userTypeTabs: Tab[] = codeExamples.map((userType) => ({
    id: userType.id,
    label: userType.label,
    content: (
      <UserTypeContent 
        userType={userType}
        activeExample={activeExample}
        onExampleChange={setActiveExample}
      />
    )
  }));

  return (
    <section id="examples" className="hidden md:block py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'PT Sans Narrow, sans-serif' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Interactive Examples
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Discover how pplx-cli transforms your workflow with practical examples 
            tailored for developers, researchers, and knowledge workers.
          </motion.p>
        </div>

        {/* Interactive Tab Interface */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <TabGroup
            tabs={userTypeTabs}
            defaultTab={activeUserType}
            onChange={(tabId) => {
              setActiveUserType(tabId);
              setActiveExample(0); // Reset to first example when switching user types
            }}
            variant="pills"
            size="lg"
            className="mb-8"
          />
        </motion.div>
      </div>
    </section>
  );
}

// Component for displaying content for each user type
function UserTypeContent({ 
  userType, 
  activeExample, 
  onExampleChange 
}: { 
  userType: UserTypeExample;
  activeExample: number;
  onExampleChange: (index: number) => void;
}) {
  return (
    <div className="space-y-8">
      {/* User Type Description */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h3 className="text-2xl font-semibold text-gray-900 mb-3">
          {userType.title}
        </h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {userType.description}
        </p>
      </motion.div>

      {/* Example Navigation */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 px-4 sm:px-0">
        {userType.examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onExampleChange(index)}
            className={cn(
              'px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200',
              'hover:bg-blue-50 hover:text-blue-700',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              'min-w-0 flex-shrink-0',
              activeExample === index
                ? 'bg-blue-100 text-blue-700 shadow-sm'
                : 'bg-gray-100 text-gray-700'
            )}
          >
            <span className="truncate">{example.title}</span>
          </button>
        ))}
      </div>

      {/* Active Example Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${userType.id}-${activeExample}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {userType.examples[activeExample] && (
            <CodeBlock
              code={userType.examples[activeExample].code}
              language={userType.examples[activeExample].language as BundledLanguage}
              title={userType.examples[activeExample].title}
              description={userType.examples[activeExample].description}
              terminalStyle={true}
              showCopy={true}
              className="shadow-lg"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Quick Tips */}
      <motion.div 
        className="mt-12 bg-blue-50 rounded-xl p-6 max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <h4 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
          <span className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-2">
            💡
          </span>
          Pro Tips for {userType.label}
        </h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
          {userType.id === 'developers' && (
            <>
              <div>• Use <code className="bg-blue-100 px-1 rounded">--filter</code> to search specific file types</div>
              <div>• Combine with <code className="bg-blue-100 px-1 rounded">--model large</code> for complex queries</div>
              <div>• Set up <code className="bg-blue-100 px-1 rounded">--topic</code> for contextual searches</div>
              <div>• Export results with <code className="bg-blue-100 px-1 rounded">export-chat</code> for documentation</div>
            </>
          )}
          {userType.id === 'researchers' && (
            <>
              <div>• Use <code className="bg-blue-100 px-1 rounded">--model huge</code> for comprehensive research</div>
              <div>• Organize searches with <code className="bg-blue-100 px-1 rounded">--topic research</code></div>
              <div>• Export findings to markdown for citations</div>
              <div>• Leverage semantic search for related concepts</div>
            </>
          )}
          {userType.id === 'knowledge-workers' && (
            <>
              <div>• Create topic-based searches for better organization</div>
              <div>• Use <code className="bg-blue-100 px-1 rounded">add --recursive</code> for folder indexing</div>
              <div>• Export knowledge base to Excel for sharing</div>
              <div>• Set up regular re-indexing for updated documents</div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}