import React from 'react';
import { Zap, ShieldCheck, Search, Cpu } from 'lucide-react';

export function Features() {
  const featuresList = [
    {
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      title: 'Ultra-Fast Profiling',
      description: 'Server-side HTML analysis built with Next.js TypeScript Route Handlers for sub-second responses.',
    },
    {
      icon: <Search className="w-5 h-5 text-indigo-400" />,
      title: 'Deep Metadata Inspection',
      description: 'Automatically detects missing title tags, descriptions, OpenGraph attributes, and canonical tags.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: 'Security & Access Audits',
      description: 'Validates SSL encryption enforcement, viewport tags for mobile responsiveness, and image alt text accessibility.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      title: 'Actionable Intelligence',
      description: 'Generates real-time health scores and step-by-step recommendations to boost page rankings.',
    },
  ];

  return (
    <section id="features" className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-white/10 mt-20">
      <div className="text-center mb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
          Everything You Need to Audit Any Website
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto">
          Comprehensive, real-time diagnostic checks packaged into a sleek developer experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuresList.map((feat, idx) => (
          <div 
            key={idx} 
            className="bg-[#111] border border-white/10 rounded-xl p-6 flex flex-col items-start hover:border-white/20 transition-all hover:-translate-y-1"
          >
            <div className="p-3 rounded-lg bg-white/5 border border-white/10 mb-5">
              {feat.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{feat.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{feat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
