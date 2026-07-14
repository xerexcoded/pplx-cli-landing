'use client';

import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { cn } from '@/lib/utils';

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn('bg-[#08090d] px-5 py-12 text-[#f7f3eb] sm:px-8 lg:px-12 xl:px-16', className)}>
      <div className="mx-auto flex max-w-[1320px] flex-col gap-10 border-t border-white/15 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/" className="group inline-flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center bg-[#b7ff55] font-mono text-sm font-bold text-[#11130e] transition-transform group-hover:rotate-6">p/</span>
            <span className="font-heading text-3xl font-bold tracking-[-0.05em]">pplx-cli</span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-6 text-[#93978e]">A command line home for provider-flexible AI chat, interactive Markdown knowledge graphs, and fast private retrieval.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#b9bcb4]">
          <a href="#providers" className="transition-colors hover:text-[#b7ff55]">Providers</a>
          <a href="#wiki" className="transition-colors hover:text-[#b7ff55]">LLM Wiki</a>
          <a href="#rag" className="transition-colors hover:text-[#b7ff55]">Local RAG</a>
          <a href="#quickstart" className="transition-colors hover:text-[#b7ff55]">Quickstart</a>
          <Link href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-[#b7ff55]">
            <Github className="h-4 w-4" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[1320px] font-mono text-[10px] uppercase tracking-[0.15em] text-[#6f746b]">© {new Date().getFullYear()} pplx-cli team · MIT license</div>
    </footer>
  );
}
