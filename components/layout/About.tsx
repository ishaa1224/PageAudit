import React from 'react';
import { Code2, Server, Globe2 } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="w-full max-w-5xl mx-auto px-6 py-20 border-t border-white/10">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-400 mb-2 block">Architecture</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-6">
            Built with Next.js 15 App Router & Fullstack TypeScript
          </h2>
          
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8">
            Page Pulse operates as a high-performance, single-stack Next.js application. Request payloads pass directly through server-side Route Handlers with cheerio HTML DOM parsing, eliminating cross-origin latency and providing real-time technical SEO insights.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3">
              <Code2 className="w-5 h-5 text-indigo-400" />
              <span className="text-sm font-medium text-zinc-200">100% TypeScript</span>
            </div>
            <div className="flex items-center gap-3">
              <Server className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-medium text-zinc-200">App Router API</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe2 className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-medium text-zinc-200">Zero External Dependencies</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
