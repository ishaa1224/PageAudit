'use client';

import React from 'react';
import { Code2, Server, Globe2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="w-full max-w-5xl mx-auto px-6 py-20 border-t border-[#DDD3C6] relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#FBF8F3] border border-[#DDD3C6] rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-sm"
      >
        <div className="relative z-10 max-w-3xl">
          <span className="text-[11px] font-sans font-medium uppercase tracking-widest text-[#9B7B4A] mb-3 block">
            Philosophy & Architecture
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-[#1E1A17] tracking-tight mb-6">
            Next.js 15 App Router & Fullstack TypeScript
          </h2>
          
          <p className="text-[#6E665F] text-sm sm:text-base font-sans font-light leading-relaxed mb-8">
            Page Pulse operates as a high-performance Next.js application. Payload requests pass through server-side Route Handlers with cheerio HTML DOM parsing, eliminating cross-origin latency while delivering real-time technical SEO profiles with quiet luxury.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#DDD3C6]">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EFE7DB]/60 border border-[#DDD3C6]">
              <Code2 className="w-4 h-4 text-[#9B7B4A] stroke-[1.5]" />
              <span className="text-xs font-sans font-medium text-[#1E1A17]">100% TypeScript</span>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EFE7DB]/60 border border-[#DDD3C6]">
              <Server className="w-4 h-4 text-[#4D7A57] stroke-[1.5]" />
              <span className="text-xs font-sans font-medium text-[#1E1A17]">App Router API</span>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EFE7DB]/60 border border-[#DDD3C6]">
              <Globe2 className="w-4 h-4 text-[#9B7B4A] stroke-[1.5]" />
              <span className="text-xs font-sans font-medium text-[#1E1A17]">Zero Proxy Latency</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
