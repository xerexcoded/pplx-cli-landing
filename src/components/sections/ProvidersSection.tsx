'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Network, Orbit, SearchCheck } from 'lucide-react';
import { providers } from '@/data/site-config';

const providerIcons = [SearchCheck, Network, Orbit];

export function ProvidersSection() {
  return (
    <section id="providers" className="bg-[#f7f3eb] px-5 py-24 text-[#121311] sm:px-8 lg:px-12 lg:py-32 xl:px-16">
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="grid gap-8 border-b border-[#161814]/20 pb-12 lg:grid-cols-[0.9fr_1.1fr] lg:pb-16"
        >
          <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#63655f]">01 / providers</p>
          <div>
            <h2 className="max-w-3xl font-heading text-[clamp(3.1rem,6vw,5.9rem)] font-bold leading-[0.84] tracking-[-0.055em]">
              Pick the best route for every question.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#5b5e57]">
              The CLI keeps provider setup uncomplicated: save a default once, or select a provider and native model per command when the task calls for it.
            </p>
          </div>
        </motion.div>

        <div className="grid border-b border-[#161814]/20 md:grid-cols-3">
          {providers.map((provider, index) => {
            const Icon = providerIcons[index];
            return (
              <motion.article
                key={provider.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group border-[#161814]/20 py-10 md:border-r md:px-8 md:last:border-r-0 md:first:pl-0 md:last:pr-0 lg:py-14 lg:px-10"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-[#777a72]">0{index + 1}</span>
                  <Icon className="h-5 w-5 text-[#61645d] transition-transform duration-300 group-hover:rotate-12 group-hover:text-[#121311]" strokeWidth={1.6} />
                </div>
                <h3 className="mt-16 font-heading text-4xl font-bold leading-none tracking-[-0.045em]">{provider.name}</h3>
                <p className="mt-4 min-h-14 max-w-xs text-sm leading-6 text-[#5b5e57]">{provider.description}</p>
                <div className="mt-10 border-t border-[#161814]/15 pt-4 font-mono text-[11px] leading-5 text-[#40423d]">
                  <p className="uppercase tracking-[0.16em] text-[#777a72]">Default model</p>
                  <p className="mt-2 break-all text-[#171815]">{provider.defaultModel}</p>
                </div>
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#171815]">
                  <span>{provider.modelBehavior}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="grid gap-5 pt-7 text-sm text-[#5b5e57] sm:grid-cols-[auto_1fr] sm:items-center"
        >
          <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#666960]">Credential flow</span>
          <p>Environment variables take priority for CI and shell-specific credentials; otherwise <code className="font-mono text-[#171815]">perplexity setup</code> stores the selected provider key and default locally.</p>
        </motion.div>
      </div>
    </section>
  );
}
