'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { CopyButton } from './CopyButton';
import { highlightCode } from '@/lib/syntax-highlighter';
import type { BundledLanguage } from 'shiki';

interface CodeBlockProps {
  code: string;
  language?: BundledLanguage;
  title?: string;
  description?: string;
  className?: string;
  showCopy?: boolean;
  terminalStyle?: boolean;
}

export function CodeBlock({
  code,
  language = 'bash',
  title,
  description,
  className,
  showCopy = true,
  terminalStyle = true
}: CodeBlockProps) {
  const [highlightedCode, setHighlightedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const highlight = async () => {
      try {
        setIsLoading(true);
        const highlighted = await highlightCode(code, language, 'github-dark');
        setHighlightedCode(highlighted);
      } catch (error) {
        console.error('Failed to highlight code:', error);
        // Fallback to plain text
        setHighlightedCode(`<pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono leading-relaxed"><code>${code}</code></pre>`);
      } finally {
        setIsLoading(false);
      }
    };

    highlight();
  }, [code, language]);

  return (
    <div className={cn('relative group', className)}>
      {/* Header with title and description */}
      {(title || description) && (
        <div className="mb-3">
          {title && (
            <h4 className="text-lg font-semibold text-gray-900 mb-1">
              {title}
            </h4>
          )}
          {description && (
            <p className="text-sm text-gray-600">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Code block container */}
      <div className="relative">
        {/* Terminal header for terminal-style blocks */}
        {terminalStyle && (
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 border-b border-gray-700 rounded-t-lg">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <span className="text-sm text-gray-400 font-mono">
                {language === 'bash' || language === 'shell' ? 'Terminal' : language}
              </span>
            </div>
            <div className="ml-auto">
              {showCopy && (
                <CopyButton 
                  text={code} 
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-gray-100 hover:bg-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
              )}
            </div>
          </div>
        )}

        {/* Code content */}
        <div className={cn(
          'relative',
          terminalStyle ? 'rounded-b-lg' : 'rounded-lg',
          !terminalStyle && showCopy && 'pr-12' // Add padding for copy button when not terminal style
        )}>
          {isLoading ? (
            <div className="bg-gray-900 text-gray-100 rounded-lg p-4 animate-pulse">
              <div className="space-y-2">
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                <div className="h-4 bg-gray-700 rounded w-2/3"></div>
              </div>
            </div>
          ) : (
            <div 
              className={cn(
                'syntax-highlighted',
                terminalStyle ? 'rounded-b-lg' : 'rounded-lg'
              )}
              dangerouslySetInnerHTML={{ __html: highlightedCode }}
            />
          )}

          {/* Copy button for non-terminal style */}
          {!terminalStyle && showCopy && (
            <div className="absolute top-3 right-3">
              <CopyButton 
                text={code} 
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Preset component for command examples
export function CommandBlock({
  command,
  description,
  className
}: {
  command: string;
  description?: string;
  className?: string;
}) {
  return (
    <CodeBlock
      code={command}
      language="bash"
      description={description}
      className={className}
      terminalStyle={true}
    />
  );
}

// Preset component for code snippets without terminal styling
export function CodeSnippet({
  code,
  language = 'bash',
  title,
  className
}: {
  code: string;
  language?: BundledLanguage;
  title?: string;
  className?: string;
}) {
  return (
    <CodeBlock
      code={code}
      language={language}
      title={title}
      className={className}
      terminalStyle={false}
    />
  );
}