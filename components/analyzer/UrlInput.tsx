'use client';

import { FormEvent } from 'react';
import { X, ClipboardPaste, ArrowRight } from 'lucide-react';

interface UrlInputProps {
  url: string;
  setUrl: (url: string) => void;
  onAnalyze: (url: string) => void;
  loading: boolean;
}

export function UrlInput({ url, setUrl, onAnalyze, loading }: UrlInputProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    onAnalyze(url.trim());
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error('Failed to read clipboard text: ', err);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-6 z-10 relative">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center bg-[#0a0a0a] border border-white/10 rounded-2xl p-2 transition-colors focus-within:border-white/30 focus-within:ring-2 focus-within:ring-white/10">
          <div className="flex-1 flex items-center relative">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              disabled={loading}
              className="w-full bg-transparent border-none text-base sm:text-lg text-white placeholder-zinc-600 px-4 sm:px-6 py-4 sm:py-5 focus:outline-none focus:ring-0 disabled:opacity-50"
            />
            
            <div className="absolute right-2 sm:right-4 flex items-center gap-1 sm:gap-2">
              {url && (
                <button 
                  type="button" 
                  onClick={() => setUrl('')}
                  disabled={loading}
                  className="p-2 text-zinc-500 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
                  title="Clear"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              <button 
                type="button"
                onClick={handlePaste}
                disabled={loading}
                className="p-2 text-zinc-500 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
                title="Paste from clipboard"
              >
                <ClipboardPaste className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="ml-2 bg-white text-black hover:bg-zinc-200 disabled:bg-white/20 disabled:text-white/50 px-6 sm:px-8 py-4 sm:py-5 rounded-xl font-semibold transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </form>
    </div>
  );
}
