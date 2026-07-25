'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <div className="pt-20 pb-10 px-6 max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">
      {/* Soft Ambient Radial Light behind Hero Title */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 bg-[#F4E3D3]/60 rounded-full blur-3xl pointer-events-none" />

      {/* Editorial Product Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#EFE6DC] border border-[#E3D9CC] text-[11px] font-sans tracking-widest text-[#6E665F] uppercase mb-8 shadow-xs"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#9B7B4A]" />
        <span>Technical SEO & Website Analysis</span>
      </motion.div>

      {/* Product-Focused Serif Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#1E1A17] tracking-tight leading-[1.12] mb-6 max-w-3xl relative z-10"
      >
        AI-Powered Website Intelligence
      </motion.h1>

      {/* Refined Copy Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-base sm:text-lg text-[#6E665F] max-w-xl font-sans font-light leading-relaxed mb-10 relative z-10"
      >
        Analyze SEO, metadata, accessibility, security, and performance in one comprehensive AI-powered report.
      </motion.p>
    </div>
  );
}
