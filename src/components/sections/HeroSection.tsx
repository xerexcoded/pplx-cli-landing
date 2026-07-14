'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Terminal } from 'lucide-react';
import { CopyButton } from '@/components/ui/CopyButton';
import { siteConfig } from '@/data/site-config';

const installCommand = 'pip install pplx-cli';

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#08090d] text-[#f7f3eb]">
      <div className="hero-grid absolute inset-0 -z-10 opacity-70" />
      <div className="hero-glow hero-glow-left absolute -left-48 top-12 -z-10 h-[34rem] w-[34rem] rounded-full blur-3xl" />
      <div className="hero-glow hero-glow-right absolute -right-32 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full blur-3xl" />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-center gap-12 px-5 pb-14 pt-28 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(28rem,1.08fr)] lg:px-12 xl:px-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="mb-8 flex items-center gap-3 text-[0.69rem] font-semibold uppercase tracking-[0.2em] text-[#b7ff55]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7ff55] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b7ff55]" />
            </span>
            Multi-provider AI CLI
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: 'easeOut' }}
            className="font-heading text-[clamp(4.5rem,11vw,9rem)] font-bold leading-[0.74] tracking-[-0.065em] text-[#f7f3eb]"
          >
            pplx-cli
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="mt-8 max-w-xl text-[clamp(1.65rem,3.2vw,3.15rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-[#d8d4cc]"
          >
            One command surface for the models and knowledge you already use.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.23, ease: 'easeOut' }}
            className="mt-6 max-w-lg text-base leading-7 text-[#979995] sm:text-lg"
          >
            Choose Perplexity, NVIDIA NIM, or OpenRouter for chat. Keep your RAG knowledge base fast, local, and under your control.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.31, ease: 'easeOut' }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#providers"
              className="group inline-flex min-h-12 items-center justify-center gap-3 bg-[#b7ff55] px-5 text-sm font-bold text-[#10120d] transition-transform duration-200 hover:-translate-y-1"
            >
              Explore providers
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/20 px-5 text-sm font-semibold text-[#e8e5dd] transition-colors duration-200 hover:border-white/50 hover:bg-white/5"
            >
              <Github className="h-4 w-4" />
              View source
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.43 }}
            className="mt-10 flex items-center gap-3 font-mono text-xs text-[#8d908a]"
          >
            <span className="h-px w-8 bg-[#6d706b]" />
            Multi-provider chat&nbsp; / &nbsp;local RAG&nbsp; / &nbsp;LLM wiki
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, x: 28 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-2xl lg:ml-auto"
        >
          <div className="absolute -inset-px bg-gradient-to-br from-[#b7ff55]/70 via-white/10 to-transparent" />
          <div className="relative overflow-hidden bg-[#101216] shadow-[0_30px_90px_rgba(0,0,0,0.42)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[11px] text-[#838781]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ff6b55]" />
                <span className="h-2 w-2 rounded-full bg-[#f4c34d]" />
                <span className="h-2 w-2 rounded-full bg-[#b7ff55]" />
              </div>
              <span>pplx-cli / session-042</span>
              <Terminal className="h-3.5 w-3.5" />
            </div>

            <div className="p-5 font-mono text-xs leading-6 sm:p-7 sm:text-sm sm:leading-7">
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-white/10 pb-5">
                <div>
                  <p className="text-[#858a83]">$ install</p>
                  <p className="mt-1 text-[#f7f3eb]">{installCommand}</p>
                </div>
                <CopyButton text={installCommand} variant="ghost" className="text-[#b7ff55] hover:bg-white/10 hover:text-[#d7ff9b]" />
              </div>

              <div className="mt-6">
                <p className="text-[#858a83]">$ configure default</p>
                <p className="mt-1 text-[#f7f3eb]">perplexity setup --provider nvidia</p>
                <p className="mt-3 text-[#b7ff55]">✓ NVIDIA NIM key stored securely</p>
              </div>

              <div className="mt-6 border-l border-[#b7ff55] pl-4">
                <p className="text-[#858a83]">$ ask with an override</p>
                <p className="mt-1 break-words text-[#f7f3eb]">perplexity ask --provider openrouter --model openrouter/free &quot;Summarize the release&quot;</p>
                <p className="mt-4 text-[#c5c8c2]">Using provider: <span className="text-[#b7ff55]">OpenRouter</span></p>
                <p className="text-[#858a83]">Response ready · history saved locally</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#858a83] sm:px-7">
              <span>chat / hosted</span>
              <span>rag / local</span>
              <span>wiki / visual</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden border border-[#b7ff55]/40 bg-[#101216] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#b7ff55] sm:block">
            provider: routed
          </div>
        </motion.div>
      </div>
    </section>
  );
}
