'use client';

import React, { useState, useRef, useId } from 'react';
import { cn } from '@/lib/utils';

export interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

interface TabGroupProps {
  tabs: Tab[];
  defaultTab?: string;
  className?: string;
  variant?: 'default' | 'pills' | 'underline';
  size?: 'sm' | 'md' | 'lg';
  onChange?: (tabId: string) => void;
}

export function TabGroup({
  tabs,
  defaultTab,
  className,
  variant = 'default',
  size = 'md',
  onChange
}: TabGroupProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const uniqueId = useId();

  const handleTabClick = (tabId: string) => {
    if (tabs.find(tab => tab.id === tabId)?.disabled) return;
    
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const handleKeyDown = (event: React.KeyboardEvent, tabId: string) => {
    const currentIndex = tabs.findIndex(tab => tab.id === tabId);
    let nextIndex = currentIndex;

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
        break;
      case 'ArrowRight':
        event.preventDefault();
        nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
        break;
      case 'Home':
        event.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        nextIndex = tabs.length - 1;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        handleTabClick(tabId);
        return;
      default:
        return;
    }

    // Find next non-disabled tab
    while (tabs[nextIndex]?.disabled && nextIndex !== currentIndex) {
      if (event.key === 'ArrowLeft' || event.key === 'End') {
        nextIndex = nextIndex > 0 ? nextIndex - 1 : tabs.length - 1;
      } else {
        nextIndex = nextIndex < tabs.length - 1 ? nextIndex + 1 : 0;
      }
    }

    const nextTabId = tabs[nextIndex]?.id;
    if (nextTabId) {
      tabRefs.current.get(nextTabId)?.focus();
    }
  };

  const sizeClasses = {
    sm: 'text-xs sm:text-xs px-1 sm:px-1 py-1.5',
    md: 'text-sm sm:text-base px-3 sm:px-4 py-2',
    lg: 'text-base sm:text-lg px-4 sm:px-5 py-2.5'
  };

  const variantClasses = {
    default: {
      tabList: 'border-b border-border',
      tab: 'border-b-2 border-transparent hover:border-gray-300 hover:text-text-primary',
      activeTab: 'border-primary-500 text-primary-600',
      disabledTab: 'opacity-50 cursor-not-allowed'
    },
    pills: {
      tabList: 'bg-gray-100 rounded-lg p-1',
      tab: 'rounded-md hover:bg-white hover:shadow-sm transition-all duration-200',
      activeTab: 'bg-white shadow-sm text-primary-600',
      disabledTab: 'opacity-50 cursor-not-allowed'
    },
    underline: {
      tabList: 'border-b border-border',
      tab: 'relative hover:text-text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-transparent after:transition-colors',
      activeTab: 'text-primary-600 after:bg-primary-500',
      disabledTab: 'opacity-50 cursor-not-allowed'
    }
  };

  const currentVariant = variantClasses[variant];

  return (
    <div className={cn('w-full', className)}>
      {/* Tab List */}
      <div
        ref={tabListRef}
        className={cn(
          'flex',
          currentVariant.tabList,
          variant === 'pills' ? 'flex-wrap sm:flex-nowrap' : 'overflow-x-auto scrollbar-hide'
        )}
        role="tablist"
        aria-label="Content tabs"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(el) => {
              if (el) {
                tabRefs.current.set(tab.id, el);
              } else {
                tabRefs.current.delete(tab.id);
              }
            }}
            className={cn(
              'font-medium text-text-secondary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:z-10',
              'whitespace-nowrap min-w-0',
              sizeClasses[size],
              currentVariant.tab,
              activeTab === tab.id && currentVariant.activeTab,
              tab.disabled && currentVariant.disabledTab,
              variant === 'pills' && 'flex-1 text-center min-w-[120px]', // Add min-width for pills variant
              variant !== 'pills' && 'flex-shrink-0' // Prevent shrinking for other variants
            )}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`${uniqueId}-panel-${tab.id}`}
            id={`${uniqueId}-tab-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => handleTabClick(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, tab.id)}

          >
            <span className="truncate">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="mt-4">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={`${uniqueId}-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`${uniqueId}-tab-${tab.id}`}
            hidden={activeTab !== tab.id}
            className={cn(
              'focus:outline-none',
              activeTab === tab.id && 'animate-fade-in'
            )}
            tabIndex={0}
          >
            {activeTab === tab.id && tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}

// Preset tab components for common use cases
export function CodeTabGroup({
  examples,
  className
}: {
  examples: Array<{
    id: string;
    label: string;
    code: string;
    language?: string;
  }>;
  className?: string;
}) {
  const tabs: Tab[] = examples.map((example) => ({
    id: example.id,
    label: example.label,
    content: (
      <div className="relative">
        <pre className="bg-code-bg border border-border rounded-lg p-4 overflow-x-auto">
          <code className="text-code text-sm font-mono">
            {example.code}
          </code>
        </pre>
      </div>
    )
  }));

  return (
    <TabGroup
      tabs={tabs}
      variant="underline"
      className={className}
    />
  );
}