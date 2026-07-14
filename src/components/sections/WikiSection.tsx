'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileOutput, MousePointer2, Network, ScanSearch } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';

const graphCommand = 'perplexity knowledge-graph --dir ~/my-vault';
const exportCommand = 'perplexity knowledge-graph --dir ~/my-vault --output ~/Desktop/wiki.html';

const graphNodes = [
  { id: 'wiki', label: 'LLM Wiki', detail: 'Your connected Markdown vault', position: 'left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2', size: 'h-28 w-28', tone: 'bg-[#b7ff55] text-[#11130e]' },
  { id: 'agents', label: 'Agents', detail: 'Working notes and instructions', position: 'left-[11%] top-[21%]', size: 'h-20 w-20', tone: 'border border-[#b7ff55]/70 bg-[#1b1f18] text-[#f7f3eb]' },
  { id: 'prompts', label: 'Prompts', detail: 'Reusable prompt patterns', position: 'right-[10%] top-[15%]', size: 'h-16 w-16', tone: 'border border-white/30 bg-[#1b1f18] text-[#f7f3eb]' },
  { id: 'retrieval', label: 'Retrieval', detail: 'RAG concepts and references', position: 'left-[19%] bottom-[13%]', size: 'h-[4.5rem] w-[4.5rem]', tone: 'border border-white/25 bg-[#1b1f18] text-[#f7f3eb]' },
  { id: 'research', label: 'Research', detail: 'Linked source material', position: 'right-[19%] bottom-[11%]', size: 'h-24 w-24', tone: 'border border-[#ff6b55]/80 bg-[#1b1f18] text-[#f7f3eb]' },
  { id: 'external', label: 'External', detail: 'Referenced URLs and absent notes', position: 'right-[3%] top-[49%]', size: 'h-12 w-12', tone: 'border border-[#ff6b55]/90 bg-[#ff6b55] text-[#17120f]' },
] as const;

const capabilities = [
  {
    icon: Network,
    title: 'Understands the links you write',
    detail: 'Parses wikilinks, aliases, headings, Markdown links, relative paths, and external URLs.',
  },
  {
    icon: MousePointer2,
    title: 'Explore instead of browse',
    detail: 'Drag, zoom, and inspect a force-directed graph that reveals clusters and high-connection notes.',
  },
  {
    icon: FileOutput,
    title: 'Keep a portable artifact',
    detail: 'Open a local graph immediately or save a standalone HTML file for offline sharing and review.',
  },
];

export function WikiSection() {
  const [activeNodeId, setActiveNodeId] = useState<(typeof graphNodes)[number]['id']>('wiki');
  const activeNode = useMemo(
    () => graphNodes.find((node) => node.id === activeNodeId) ?? graphNodes[0],
    [activeNodeId],
  );

  return (
    <section id="wiki" className="relative overflow-hidden bg-[#e9ffca] px-5 py-24 text-[#121311] sm:px-8 lg:px-12 lg:py-32 xl:px-16">
      <div className="wiki-halo pointer-events-none absolute -right-40 top-1/4 h-[30rem] w-[30rem] rounded-full" />
      <div className="relative mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="grid gap-8 border-b border-[#161814]/20 pb-12 lg:grid-cols-[0.9fr_1.1fr] lg:pb-16"
        >
          <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#56614a]">02 / LLM wiki</p>
          <div>
            <h2 className="max-w-3xl font-heading text-[clamp(3.25rem,6vw,6.25rem)] font-bold leading-[0.82] tracking-[-0.06em]">
              Your LLM wiki, mapped—not buried.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#4b5542]">
              Turn an interlinked Markdown vault into a living knowledge graph. See how notes, research, prompts, and open questions actually connect.
            </p>
          </div>
        </motion.div>

        <div className="grid min-w-0 gap-12 pt-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="wiki-canvas relative min-h-[26rem] overflow-hidden border border-[#121311]/25 bg-[#121411] sm:min-h-[32rem]"
          >
            <div className="absolute left-5 top-5 z-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a6ae9b] sm:left-7 sm:top-7">
              <ScanSearch className="h-3.5 w-3.5 text-[#b7ff55]" />
              vault / relationships
            </div>

            <svg viewBox="0 0 700 500" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M350 210 C255 140 180 125 102 100" className="wiki-link" />
              <path d="M350 210 C445 125 540 95 618 78" className="wiki-link" />
              <path d="M350 210 C250 305 210 370 150 410" className="wiki-link" />
              <path d="M350 210 C450 305 515 362 565 405" className="wiki-link" />
              <path d="M350 210 C505 230 615 250 664 250" className="wiki-link wiki-link-alert" />
              <path d="M105 100 C250 165 432 332 565 405" className="wiki-link wiki-link-muted" />
            </svg>

            {graphNodes.map((node, index) => (
              <motion.button
                key={node.id}
                type="button"
                initial={{ opacity: 0, scale: 0.75 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.12 + index * 0.07 }}
                onMouseEnter={() => setActiveNodeId(node.id)}
                onFocus={() => setActiveNodeId(node.id)}
                onClick={() => setActiveNodeId(node.id)}
                className={`absolute z-10 flex ${node.size} ${node.position} items-center justify-center rounded-full text-center font-mono text-[9px] font-bold uppercase leading-tight tracking-[0.08em] transition-transform duration-300 hover:scale-110 focus-visible:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7f3eb] sm:text-[10px] ${node.tone} ${activeNodeId === node.id ? 'scale-110 shadow-[0_0_0_8px_rgba(183,255,85,0.14)]' : ''}`}
                aria-pressed={activeNodeId === node.id}
              >
                {node.label}
              </motion.button>
            ))}

            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-5 left-5 right-5 border-t border-white/15 pt-4 font-mono text-[11px] text-[#c4c9bd] sm:bottom-7 sm:left-7 sm:right-7"
            >
              <span className="text-[#b7ff55]">active note / </span>{activeNode.label.toLowerCase()} <span className="text-[#777e72]">— {activeNode.detail}</span>
            </motion.div>
          </motion.div>

          <div className="min-w-0 border-t border-[#161814]/20 lg:border-t-0">
            <div className="border-b border-[#161814]/20 py-7 font-mono text-xs leading-6 text-[#31372d] sm:py-8">
              <p className="uppercase tracking-[0.16em] text-[#5b6651]">Build the graph</p>
              <div className="mt-4 flex min-w-0 items-start justify-between gap-4">
                <code className="min-w-0 break-all text-sm leading-6">$ {graphCommand}</code>
                <CopyButton text={graphCommand} variant="ghost" className="shrink-0 text-[#182113] hover:bg-[#121411]/10 hover:text-[#121411]" />
              </div>
            </div>

            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <motion.div
                  key={capability.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="grid grid-cols-[2.4rem_1fr_auto] gap-4 border-b border-[#161814]/20 py-7 sm:grid-cols-[3.2rem_1fr_auto] sm:gap-6 sm:py-8"
                >
                  <Icon className="mt-1 h-5 w-5 text-[#2f4223]" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.03em]">{capability.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#52604a]">{capability.detail}</p>
                  </div>
                  <span className="font-mono text-xs text-[#596650]">0{index + 1}</span>
                </motion.div>
              );
            })}

            <div className="py-7 sm:py-8">
              <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#5b6651]">Save it offline</p>
              <div className="mt-4 flex min-w-0 items-start justify-between gap-4 font-mono text-xs leading-6 text-[#31372d]">
                <code className="min-w-0 break-all">$ {exportCommand}</code>
                <CopyButton text={exportCommand} variant="ghost" className="shrink-0 text-[#182113] hover:bg-[#121411]/10 hover:text-[#121411]" />
              </div>
              <a href="#rag" className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#25381a] transition-colors hover:text-[#11130e]">
                Bring the context into RAG
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
