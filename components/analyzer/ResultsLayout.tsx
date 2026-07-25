'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { ScoreRing } from '../ui/ScoreRing';
import { AnalyzerResponse } from '@/types/analyzer';
import { AlertCircle, Clock, Activity, Hash, FileText, Image as ImageIcon, Link as LinkIcon, Globe, Lock, Layout, CheckCircle2 } from 'lucide-react';

interface ResultsLayoutProps {
  data: AnalyzerResponse | null;
  loading: boolean;
  error: string | null;
  onExampleClick: (url: string) => void;
}

export function ResultsLayout({ data, loading, error, onExampleClick }: ResultsLayoutProps) {
  if (loading) {
    return (
      <div className="mt-24 max-w-6xl mx-auto px-6 flex flex-col items-center">
        <div className="w-12 h-12 border-2 border-white/10 border-t-white rounded-full animate-spin mb-6" />
        <p className="text-zinc-500 font-medium tracking-wide">Scanning website architecture & fetching SEO metadata...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-24 max-w-3xl mx-auto px-6">
        <div className="bg-[#111] border border-red-500/20 p-8 rounded-xl text-center flex flex-col items-center">
          <AlertCircle className="w-10 h-10 text-red-500 mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">Analysis Failed</h3>
          <p className="text-zinc-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-5xl mx-auto px-6 w-full mb-24 mt-12">
        <div className="text-center animate-fade-in [animation-delay:200ms]">
          <p className="text-xs text-zinc-500 mb-6 uppercase tracking-wider font-semibold">Try analyzing these live examples</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['https://github.com', 'https://stripe.com', 'https://react.dev'].map((exampleUrl) => (
              <button 
                key={exampleUrl}
                onClick={() => onExampleClick(exampleUrl)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] border border-white/10 text-white hover:bg-[#151515] hover:border-white/20 transition-all cursor-pointer shadow-sm hover:shadow-lg hover:-translate-y-0.5"
              >
                <span>{exampleUrl.replace('https://', '')}</span>
              </button>
            ))}
          </div>
        </div>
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
    recommendations.push('Improve server response time by utilizing caching or CDNs.');
  }
  if (data.h1_count !== 1) {
    score -= 15;
    recommendations.push('Ensure exactly one H1 heading is present to establish clear page hierarchy.');
  }
  if (data.images_missing_alt.length > 0) {
    score -= 10;
    recommendations.push(`Add descriptive alt attributes to ${data.images_missing_alt.length} image(s) for accessibility and SEO.`);
  }
  if (!data.https_enabled) {
    score -= 15;
    recommendations.push('Enforce HTTPS on all requests to secure data and improve search engine trust.');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('Your website is well optimized. Keep up the good work!');
  }

  score = Math.max(0, score);

  return (
    <div className="mt-20 max-w-6xl mx-auto px-6 space-y-16 mb-24 w-full">
      {/* Overview & Core Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-up">
        <div className="lg:col-span-1 bg-[#111] border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center">
          <ScoreRing score={score} />
        </div>
        
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card title="Response Time" value={`${data.response_time}s`} icon={<Clock className="w-4 h-4" />} />
          <Card title="HTTP Status" value={data.http_status} icon={<Activity className="w-4 h-4" />} />
          <Card title="H1 Tags" value={data.h1_count} icon={<Hash className="w-4 h-4" />} />
          <Card title="Word Count" value={data.approximate_word_count} icon={<FileText className="w-4 h-4" />} />
        </div>
      </div>

      {/* Recommendations */}
      <div className="animate-slide-up [animation-delay:150ms]">
        <h3 className="text-lg font-medium text-white mb-6 border-b border-white/10 pb-4">Actionable Recommendations</h3>
        <div className="grid grid-cols-1 gap-4">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="bg-[#111] border border-white/10 rounded-xl p-5 flex items-start gap-4 hover:bg-[#141414] transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-zinc-300 font-medium leading-relaxed">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Content Analysis */}
      <div className="animate-slide-up [animation-delay:300ms]">
        <h3 className="text-lg font-medium text-white mb-6 border-b border-white/10 pb-4">Content & Metadata Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card title="Page Title" className="col-span-1 md:col-span-2" icon={<FileText className="w-4 h-4" />}>
            <p className="text-lg text-white font-medium mt-2">{data.page_title}</p>
          </Card>
          <Card title="Meta Description" className="col-span-1 md:col-span-2" icon={<Layout className="w-4 h-4" />}>
            <p className="text-zinc-400 leading-relaxed mt-2">{data.meta_description}</p>
          </Card>
          <Card title="Missing Alt Text" className="col-span-1 md:col-span-2" icon={<ImageIcon className="w-4 h-4" />}>
            <div className="flex items-center gap-3 my-2">
              <span className={`text-4xl font-bold ${data.images_missing_alt.length > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>
                {data.images_missing_alt.length}
              </span>
              <span className="text-zinc-500 font-medium">images missing alt attributes</span>
            </div>
            {data.images_missing_alt.length > 0 && (
              <ul className="space-y-2 mt-4 bg-black p-4 rounded-lg border border-white/5 max-h-48 overflow-y-auto">
                {data.images_missing_alt.map((src, idx) => (
                  <li key={idx} className="text-xs text-zinc-400 truncate font-mono" title={src}>
                    {src || '(empty src)'}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="animate-slide-up [animation-delay:450ms]">
        <h3 className="text-lg font-medium text-white mb-6 border-b border-white/10 pb-4">Technical Insights</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <Card title="HTTPS" value={data.https_enabled ? 'Yes' : 'No'} icon={<Lock className="w-4 h-4" />} />
          <Card title="Total Images" value={data.total_images_count ?? 'N/A'} icon={<ImageIcon className="w-4 h-4" />} />
          <Card title="Total Links" value={data.total_links ?? 'N/A'} icon={<LinkIcon className="w-4 h-4" />} />
          <Card title="Language" value={data.language || 'N/A'} icon={<Globe className="w-4 h-4" />} />
          <Card title="Canonical Tag" value={data.canonical_tag_present ? 'Yes' : 'No'} icon={<CheckCircle2 className="w-4 h-4" />} />
        </div>
      </div>
    </div>
  );
}
