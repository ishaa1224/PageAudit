'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Hero } from '@/components/layout/Hero';
import { Features } from '@/components/layout/Features';
import { About } from '@/components/layout/About';
import { UrlInput } from '@/components/analyzer/UrlInput';
import { ResultsLayout } from '@/components/analyzer/ResultsLayout';
import { AnalyzerResponse } from '@/types/analyzer';

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AnalyzerResponse | null>(null);
  const [url, setUrl] = useState(searchParams.get('url') || '');

  const handleAnalyze = async (urlToAnalyze: string) => {
    const trimmed = urlToAnalyze.trim();
    if (!trimmed) return;

    // Client-side URL format validation
    try {
      const u = new URL(trimmed);
      if (!['http:', 'https:'].includes(u.protocol) || !u.hostname) {
        router.push(`/error?type=InvalidUrlError&url=${encodeURIComponent(trimmed)}`);
        return;
      }
    } catch {
      router.push(`/error?type=InvalidUrlError&url=${encodeURIComponent(trimmed)}`);
      return;
    }

    setLoading(true);
    setData(null);
    setUrl(trimmed);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });

      const json = await response.json();

      if (!response.ok || json.error) {
        const errorKey = json.error || 'UnknownError';
        router.push(`/error?type=${encodeURIComponent(errorKey)}&url=${encodeURIComponent(trimmed)}`);
        return;
      }

      setData(json as AnalyzerResponse);
    } catch {
      router.push(`/error?type=ConnectionError&url=${encodeURIComponent(trimmed)}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const autoRun = searchParams.get('autoRun');
    const paramUrl = searchParams.get('url');
    if (autoRun === 'true' && paramUrl) {
      handleAnalyze(paramUrl);
    }
  }, [searchParams]);

  return (
    <main className="flex-1 flex flex-col items-center w-full">
      <Hero />
      
      <UrlInput 
        url={url}
        setUrl={setUrl}
        onAnalyze={handleAnalyze} 
        loading={loading} 
      />

      <ResultsLayout 
        data={data} 
        loading={loading} 
        error={null} 
        onExampleClick={(exampleUrl) => {
          setUrl(exampleUrl);
          handleAnalyze(exampleUrl);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
      
      <Features />
      <About />
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/10 border-t-white rounded-full animate-spin" />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
