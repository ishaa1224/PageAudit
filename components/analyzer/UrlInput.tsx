'use client';

import { FormEvent } from 'react';
import { X, ClipboardPaste, ArrowRight, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <div className="w-full max-w-3xl mx-auto px-6 z-20 relative">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {/* Soft Ambient Light Glow Underneath Search Bar */}
        <div className="absolute -inset-2 bg-gradient-to-r from-[#F4E3D3]/60 via-[#F7ECE1]/60 to-[#F1E0CE]/60 rounded-3xl blur-xl opacity-80 pointer-events-none" />

        <form onSubmit={handleSubmit} className="relative">
          <div className="relative flex items-center bg-[#FDFBF7] border border-[#E3D9CC] rounded-3xl p-2.5 shadow-[0_8px_30px_rgb(30,26,23,0.04)] transition-all duration-300 focus-within:border-[#9B7B4A] focus-within:ring-2 focus-within:ring-[#9B7B4A]/10 hover:border-[#D5C9BB]">
            {/* Globe Icon */}
            <div className="pl-4 text-[#9B7B4A] flex items-center justify-center">
              <Globe className="w-4 h-4 stroke-[1.5]" />
            </div>

            {/* Input Field */}
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              disabled={loading}
              className="w-full bg-transparent border-none text-base text-[#1E1A17] placeholder-[#A0988E] px-4 py-3.5 focus:outline-none focus:ring-0 disabled:opacity-50 font-sans tracking-wide"
            />

            {/* Clear & Paste buttons */}
            <div className="flex items-center gap-1 mr-2">
              {url && (
                <button
                  type="button"
                  onClick={() => setUrl('')}
                  disabled={loading}
                  className="p-2 text-[#A0988E] hover:text-[#1E1A17] transition-colors disabled:opacity-50 cursor-pointer rounded-xl hover:bg-[#EFE6DC]"
                  title="Clear URL"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={handlePaste}
                disabled={loading}
                className="p-2 text-[#A0988E] hover:text-[#1E1A17] transition-colors disabled:opacity-50 cursor-pointer rounded-xl hover:bg-[#EFE6DC]"
                title="Paste from clipboard"
              >
                <ClipboardPaste className="w-4 h-4" />
              </button>
            </div>

            {/* Warm Bronze Analyze Button with Soft Glow */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="bg-[#9B7B4A] hover:bg-[#85673C] text-[#FDFBF7] font-sans font-medium text-sm px-7 py-3.5 rounded-2xl transition-all duration-300 flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-[0_4px_16px_rgba(155,123,74,0.2)] disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#FDFBF7]/40 border-t-[#FDFBF7] rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
