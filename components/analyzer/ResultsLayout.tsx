'use client';

import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { ScoreRing } from '../ui/ScoreRing';
import { LoadingSkeleton } from './LoadingSkeleton';
import { AnalyzerResponse } from '@/types/analyzer';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Activity, 
  Hash, 
  FileText, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  Globe, 
  Lock, 
  Layout, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink 
} from 'lucide-react';

interface ResultsLayoutProps {
  data: AnalyzerResponse | null;
  loading: boolean;
  error: string | null;
  onExampleClick: (url: string) => void;
}

export function ResultsLayout({ data, loading, error, onExampleClick }: ResultsLayoutProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyJson = async () => {
    if (!data) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return null;
  }

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-6 w-full mb-24 mt-10 z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-[11px] font-sans font-medium text-[#6E665F] uppercase tracking-widest block mb-4">
            Try Sample Websites
          </span>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: 'github.com', url: 'https://github.com' },
              { name: 'stripe.com', url: 'https://stripe.com' },
              { name: 'react.dev', url: 'https://react.dev' },
              { name: 'vercel.com', url: 'https://vercel.com' },
            ].map((item) => (
              <motion.button
                key={item.url}
                whileHover={{ y: -2 }}
                onClick={() => onExampleClick(item.url)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FDFBF7] border border-[#E3D9CC] text-xs font-sans text-[#1E1A17] hover:border-[#9B7B4A] hover:text-[#9B7B4A] transition-all cursor-pointer shadow-[0_4px_16px_rgba(30,26,23,0.03)]"
              >
                <span>{item.name}</span>
                <ExternalLink className="w-3 h-3 text-[#9B7B4A]" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  let score = 100;
  const recommendations: string[] = [];

  if (data.http_status >= 400) {
    score -= 50;
    recommendations.push('Fix broken page or server configuration (HTTP status indicates error).');
  }
  if (data.response_time > 2) {
    score -= 10;
    recommendations.push('Improve server response time by utilizing edge caching or CDN distribution.');
  }
  if (data.h1_count !== 1) {
    score -= 15;
    recommendations.push('Ensure exactly one H1 tag is present for clear document structure.');
  }
  if (data.images_missing_alt && data.images_missing_alt.length > 0) {
    score -= 10;
    recommendations.push(`Add descriptive alt attributes to ${data.images_missing_alt.length} image(s) for accessibility.`);
  }
  if (!data.https_enabled) {
    score -= 15;
    recommendations.push('Enforce HTTPS on all connections to secure user traffic.');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('Your website is fully optimized and adheres to technical SEO best practices!');
  }

  score = Math.max(0, score);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mt-16 max-w-5xl mx-auto px-6 space-y-12 mb-24 w-full relative z-10"
    >
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E3D9CC]">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-serif text-2xl font-normal text-[#1E1A17] tracking-tight">Audit Report</h2>
            <span className="text-[10px] font-sans font-medium px-2.5 py-0.5 rounded-full bg-[#4D7A57]/10 border border-[#4D7A57]/30 text-[#4D7A57]">
              Complete
            </span>
          </div>
          <p className="text-xs text-[#6E665F] font-mono mt-1">{data.url || data.final_url}</p>
        </div>

        <button
          onClick={handleCopyJson}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FDFBF7] border border-[#E3D9CC] hover:border-[#9B7B4A] text-xs font-sans text-[#1E1A17] hover:text-[#9B7B4A] transition-all cursor-pointer shadow-xs self-start sm:self-auto"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#4D7A57]" /> : <Copy className="w-3.5 h-3.5 text-[#9B7B4A]" />}
          <span>{copied ? 'Copied' : 'Export Data'}</span>
        </button>
      </div>

      {/* Hero Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score Ring Panel */}
        <div className="lg:col-span-1 bg-[#FDFBF7] border border-[#E3D9CC] rounded-3xl p-8 flex flex-col items-center justify-center shadow-[0_8px_30px_rgb(30,26,23,0.03)] relative overflow-hidden">
          <ScoreRing score={score} />
        </div>
        
        {/* KPI Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card 
            title="Response Time" 
            value={`${data.response_time}s`} 
            icon={<Clock className="w-4 h-4 stroke-[1.5]" />} 
            badge={data.response_time <= 1 ? 'Optimal' : 'Moderate'}
          />
          <Card 
            title="HTTP Status" 
            value={data.http_status} 
            icon={<Activity className="w-4 h-4 stroke-[1.5]" />}
            badge={data.http_status === 200 ? '200 OK' : 'Check Code'}
          />
          <Card 
            title="H1 Headings" 
            value={data.h1_count} 
            icon={<Hash className="w-4 h-4 stroke-[1.5]" />}
            badge={data.h1_count === 1 ? 'Optimal' : 'Structure Warning'}
          />
          <Card 
            title="Word Count" 
            value={data.approximate_word_count} 
            icon={<FileText className="w-4 h-4 stroke-[1.5]" />}
            badge="Content Depth"
          />
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <h3 className="text-xs font-sans font-medium uppercase tracking-widest text-[#6E665F]">
          Actionable Optimization Checklist
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {recommendations.map((rec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="bg-[#FDFBF7] border border-[#E3D9CC] rounded-2xl p-5 flex items-start gap-4 hover:border-[#D5C9BB] transition-all shadow-[0_4px_20px_rgba(30,26,23,0.03)]"
            >
              <div className="p-1 rounded-full bg-[#4D7A57]/10 border border-[#4D7A57]/30 text-[#4D7A57] shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <p className="text-[#1E1A17] font-sans font-medium text-sm leading-relaxed">{rec}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Content Analysis */}
      <div className="space-y-4">
        <h3 className="text-xs font-sans font-medium uppercase tracking-widest text-[#6E665F]">
          Content & Document Structure
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card title="Page Title" className="col-span-1 md:col-span-2" icon={<FileText className="w-4 h-4 stroke-[1.5]" />}>
            <p className="font-serif text-xl font-normal text-[#1E1A17] mt-2">{data.page_title}</p>
          </Card>

          <Card title="Meta Description" className="col-span-1 md:col-span-2" icon={<Layout className="w-4 h-4 stroke-[1.5]" />}>
            <p className="text-[#6E665F] font-sans text-sm leading-relaxed mt-2">{data.meta_description}</p>
          </Card>

          <Card title="Image Alt Attributes" className="col-span-1 md:col-span-2" icon={<ImageIcon className="w-4 h-4 stroke-[1.5]" />}>
            <div className="flex items-center gap-3 my-3">
              <span className={`font-serif text-4xl font-normal ${data.images_missing_alt && data.images_missing_alt.length > 0 ? 'text-[#B88746]' : 'text-[#4D7A57]'}`}>
                {data.images_missing_alt ? data.images_missing_alt.length : 0}
              </span>
              <span className="text-[#6E665F] text-xs font-sans">images missing alt descriptions</span>
            </div>

            {data.images_missing_alt && data.images_missing_alt.length > 0 && (
              <div className="space-y-2 mt-4 bg-[#EFE6DC] p-4 rounded-2xl border border-[#E3D9CC] max-h-48 overflow-y-auto">
                <span className="text-[10px] font-sans font-medium text-[#6E665F] uppercase tracking-widest block mb-2">Missing Alt Sources</span>
                {data.images_missing_alt.map((src, idx) => (
                  <div key={idx} className="text-xs text-[#1E1A17] font-mono truncate bg-[#FDFBF7] px-3 py-1.5 rounded-lg border border-[#E3D9CC]" title={src}>
                    {src || '(empty src)'}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Technical Insights Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-sans font-medium uppercase tracking-widest text-[#6E665F]">
          Technical & Security Audit
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <Card title="HTTPS Protocol" value={data.https_enabled ? 'Enforced' : 'Missing'} icon={<Lock className="w-4 h-4 stroke-[1.5]" />} />
          <Card title="Total Images" value={data.total_images_count ?? 'N/A'} icon={<ImageIcon className="w-4 h-4 stroke-[1.5]" />} />
          <Card title="Total Links" value={data.total_links ?? 'N/A'} icon={<LinkIcon className="w-4 h-4 stroke-[1.5]" />} />
          <Card title="HTML Lang" value={data.language || 'Not Specified'} icon={<Globe className="w-4 h-4 stroke-[1.5]" />} />
          <Card title="Canonical Tag" value={data.canonical_tag_present ? 'Present' : 'Missing'} icon={<CheckCircle2 className="w-4 h-4 stroke-[1.5]" />} />
        </div>
      </div>
    </motion.div>
  );
}
