'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Database, Search, ShieldCheck } from 'lucide-react';

const principles = [
  {
    icon: Search,
    title: 'Hybrid retrieval',
    detail: 'Vector similarity and keyword matching are fused so exact names and related ideas both surface.',
  },
  {
    icon: Database,
    title: 'One local knowledge base',
    detail: 'Notes and chat history stay together in a portable SQLite-backed index built for fast recall.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by default',
    detail: 'RAG indexing and retrieval happen on your machine; route only the answer generation you choose.',
  },
];

export function KnowledgeSection() {
  return (
    <section id="rag" className="relative overflow-hidden bg-[#121411] px-5 py-24 text-[#f7f3eb] sm:px-8 lg:px-12 lg:py-32 xl:px-16">
      <div className="knowledge-scanlines pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid min-w-0 max-w-[1320px] gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="min-w-0 lg:sticky lg:top-28 lg:self-start"
        >
          <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#b7ff55]">02 / local context</p>
          <h2 className="mt-7 max-w-lg font-heading text-[clamp(3.25rem,5.6vw,5.75rem)] font-bold leading-[0.83] tracking-[-0.055em]">
            Your knowledge has a home field advantage.
          </h2>
          <p className="mt-7 max-w-md text-lg leading-8 text-[#b9bcb4]">
            Hosted model choice and local retrieval are separate on purpose. Use the provider that fits the answer; keep the context you’ve built close.
          </p>
          <a href="#quickstart" className="mt-10 inline-flex items-center gap-3 text-sm font-bold text-[#b7ff55] transition-colors hover:text-[#d6ff9d]">
            See the three-step setup
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="min-w-0 border-t border-white/15">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="min-w-0 border-b border-white/15 py-8 sm:py-10"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#8c9087]">
              <span>local-rag / query</span>
              <span>ready</span>
            </div>
            <pre className="mt-10 w-full max-w-full overflow-x-auto font-mono text-sm leading-8 text-[#f7f3eb] sm:text-base"><code><span className="text-[#7d8179]">$ </span>perplexity rag <span className="text-[#b7ff55]">&quot;How did we handle auth retries?&quot;</span>{'\n'}{'\n'}<span className="text-[#7d8179]">mode </span>hybrid  <span className="text-[#7d8179]">sources </span>notes + chats{'\n'}<span className="text-[#7d8179]">matches </span>12      <span className="text-[#7d8179]">latency </span>89ms</code></pre>
          </motion.div>

          <div>
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group grid gap-5 border-b border-white/15 py-8 sm:grid-cols-[3rem_1fr_auto] sm:items-start sm:gap-7 sm:py-10"
                >
                  <Icon className="h-5 w-5 text-[#b7ff55]" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#f7f3eb]">{principle.title}</h3>
                    <p className="mt-3 max-w-lg text-sm leading-6 text-[#a9ada4]">{principle.detail}</p>
                  </div>
                  <span className="font-mono text-xs text-[#777b73]">0{index + 1}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
