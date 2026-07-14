'use client';

import { motion } from 'framer-motion';
import { Check, Github } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import { siteConfig } from '@/data/site-config';

const commands = [
  { number: '01', label: 'Install the CLI', command: 'pip install pplx-cli' },
  { number: '02', label: 'Choose a default provider', command: 'perplexity setup --provider openrouter' },
  { number: '03', label: 'Ask, then search locally', command: 'perplexity rag "what did we decide about retries?"' },
  { number: '04', label: 'Map your LLM wiki', command: 'perplexity knowledge-graph --dir ~/my-vault' },
];

export function QuickStartSection() {
  const fullSetup = commands.map(({ command }) => command).join('\n');

  return (
    <section id="quickstart" className="bg-[#f7f3eb] px-5 py-24 text-[#121311] sm:px-8 lg:px-12 lg:py-32 xl:px-16">
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-7 border-b border-[#161814]/20 pb-12 lg:flex-row lg:items-end lg:pb-16"
        >
          <div>
            <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#63655f]">04 / quickstart</p>
            <h2 className="mt-7 max-w-3xl font-heading text-[clamp(3.25rem,6.2vw,6.25rem)] font-bold leading-[0.82] tracking-[-0.06em]">Four commands. Then make it yours.</h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#5b5e57]">Set a default once. Search locally, then make the connections in your Markdown wiki visible.</p>
        </motion.div>

        <div className="grid min-w-0 border-b border-[#161814]/20 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="min-w-0 divide-y divide-[#161814]/20 border-[#161814]/20 lg:border-r">
            {commands.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="grid min-w-0 grid-cols-[3rem_minmax(0,1fr)] gap-4 py-8 pr-0 sm:grid-cols-[4rem_minmax(0,1fr)] sm:py-10 lg:pr-12"
              >
                <span className="font-mono text-xs text-[#777a72]">{step.number}</span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-[-0.03em]">{step.label}</h3>
                  <code className="mt-4 block break-all font-mono text-xs leading-6 text-[#54574f] sm:text-sm">$ {step.command}</code>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="min-w-0 bg-[#171915] p-5 text-[#f7f3eb] sm:p-8 lg:m-8 lg:ml-12"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[11px] text-[#9a9e95]">
              <span>copy / paste / go</span>
              <CopyButton text={fullSetup} variant="ghost" className="text-[#b7ff55] hover:bg-white/10 hover:text-[#d7ff9b]" />
            </div>
            <pre className="mt-8 overflow-x-auto font-mono text-xs leading-8 sm:text-sm"><code>{commands.map((step) => <span key={step.number} className="block"><span className="text-[#b7ff55]">$ </span>{step.command}</span>)}</code></pre>
            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5 text-sm text-[#bfc2ba]">
              <Check className="h-4 w-4 text-[#b7ff55]" />
              No platform lock-in. Use the provider that fits.
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-5 pt-10 sm:flex-row sm:items-center"
        >
          <p className="font-mono text-xs text-[#656861]">Open source / MIT licensed / cross-platform</p>
          <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#171915] px-5 py-3 text-sm font-bold text-[#f7f3eb] transition-transform hover:-translate-y-1">
            <Github className="h-4 w-4" />
            Read the docs on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
