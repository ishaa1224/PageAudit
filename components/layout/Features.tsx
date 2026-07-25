'use client';

import React from 'react';
import { Zap, ShieldCheck, Search, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export function Features() {
  const featuresList = [
    {
      icon: <Zap className="w-4 h-4 text-[#9B7B4A] stroke-[1.5]" />,
      title: 'Sub-Second Profiling',
      description: 'Server-side HTML analysis built with Next.js App Router Route Handlers for instant responses.',
    },
    {
      icon: <Search className="w-4 h-4 text-[#9B7B4A] stroke-[1.5]" />,
      title: 'Deep Metadata Inspection',
      description: 'Automatically detects missing titles, descriptions, OpenGraph attributes, and canonical tags.',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#4D7A57] stroke-[1.5]" />,
      title: 'Security & Access Audits',
      description: 'Validates SSL encryption enforcement, viewport meta tags for mobile reactivity, and image accessibility.',
    },
    {
      icon: <Cpu className="w-4 h-4 text-[#9B7B4A] stroke-[1.5]" />,
      title: 'Actionable Intelligence',
      description: 'Generates real-time health scores and step-by-step optimization checklists to maximize search rankings.',
    },
  ];

  return (
    <section id="features" className="w-full max-w-5xl mx-auto px-6 py-20 border-t border-[#E3D9CC] mt-16 relative z-10">
      <div className="text-center mb-16">
        <span className="text-[11px] font-sans font-medium text-[#6E665F] uppercase tracking-widest block mb-2">Capabilities</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1E1A17] tracking-tight mb-4">
          Refined web profiling & architectural analysis
        </h2>
        <p className="text-[#6E665F] max-w-md mx-auto text-xs sm:text-sm font-sans font-light">
          Comprehensive, real-time technical checks packaged into a modern fluffy ambient light experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuresList.map((feat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="bg-[#FDFBF7] border border-[#E3D9CC] rounded-3xl p-6 flex flex-col items-start hover:border-[#D5C9BB] transition-all duration-300 shadow-[0_8px_30px_rgb(30,26,23,0.03)]"
          >
            <div className="p-2.5 rounded-2xl bg-[#EFE6DC] border border-[#E3D9CC] mb-5">
              {feat.icon}
            </div>
            <h3 className="font-serif text-lg font-normal text-[#1E1A17] mb-2 tracking-tight">{feat.title}</h3>
            <p className="text-xs text-[#6E665F] font-sans font-light leading-relaxed">{feat.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
