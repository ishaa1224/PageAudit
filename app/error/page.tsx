'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  AlertOctagon, 
  FileQuestion, 
  Lock, 
  WifiOff, 
  Clock, 
  FileCode, 
  ShieldAlert, 
  Server, 
  AlertTriangle, 
  ArrowLeft, 
  RefreshCw 
} from 'lucide-react';

interface ErrorDetail {
  title: string;
  message: string;
  icon: React.ReactNode;
  accentBg: string;
  accentText: string;
}

const ERROR_MAP: Record<string, ErrorDetail> = {
  InvalidUrlError: {
    title: 'Invalid URL',
    message: 'Please enter a valid URL (e.g., https://example.com).',
    icon: <AlertTriangle className="w-8 h-8 text-amber-400" />,
    accentBg: 'bg-amber-500/10 border-amber-500/20',
    accentText: 'text-amber-400',
  },
  NotFoundError: {
    title: 'Page Not Found',
    message: 'The requested webpage could not be found. Please check the URL and try again.',
    icon: <FileQuestion className="w-8 h-8 text-rose-400" />,
    accentBg: 'bg-rose-500/10 border-rose-500/20',
    accentText: 'text-rose-400',
  },
  ForbiddenError: {
    title: 'Access Restricted',
    message: 'Access to this webpage is restricted.',
    icon: <Lock className="w-8 h-8 text-orange-400" />,
    accentBg: 'bg-orange-500/10 border-orange-500/20',
    accentText: 'text-orange-400',
  },
  ConnectionError: {
    title: 'Unable to Connect',
    message: "Couldn't reach the website. Please check the URL or your internet connection.",
    icon: <WifiOff className="w-8 h-8 text-rose-400" />,
    accentBg: 'bg-rose-500/10 border-rose-500/20',
    accentText: 'text-rose-400',
  },
  TimeoutError: {
    title: 'Request Timed Out',
    message: 'The website took too long to respond. Please try again later.',
    icon: <Clock className="w-8 h-8 text-amber-400" />,
    accentBg: 'bg-amber-500/10 border-amber-500/20',
    accentText: 'text-amber-400',
  },
  NonHtmlError: {
    title: 'Unsupported Content',
    message: "This URL doesn't point to an HTML webpage. Please enter a webpage URL.",
    icon: <FileCode className="w-8 h-8 text-purple-400" />,
    accentBg: 'bg-purple-500/10 border-purple-500/20',
    accentText: 'text-purple-400',
  },
  SSLError: {
    title: 'Secure Connection Failed',
    message: "Couldn't establish a secure connection to the website.",
    icon: <ShieldAlert className="w-8 h-8 text-red-400" />,
    accentBg: 'bg-red-500/10 border-red-500/20',
    accentText: 'text-red-400',
  },
  ServerError: {
    title: 'Server Error',
    message: 'The website encountered an internal server error. Please try again later.',
    icon: <Server className="w-8 h-8 text-rose-400" />,
    accentBg: 'bg-rose-500/10 border-rose-500/20',
    accentText: 'text-rose-400',
  },
  UnknownError: {
    title: 'Something Went Wrong',
    message: 'An unexpected error occurred while processing the URL. Please try again.',
    icon: <AlertOctagon className="w-8 h-8 text-red-400" />,
    accentBg: 'bg-red-500/10 border-red-500/20',
    accentText: 'text-red-400',
  },
};

function ErrorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const type = searchParams.get('type') || 'UnknownError';
  const url = searchParams.get('url') || '';

  const details = ERROR_MAP[type] || ERROR_MAP.UnknownError;

  const handleTryAgain = () => {
    if (url) {
      router.push(`/?url=${encodeURIComponent(url)}&autoRun=true`);
    } else {
      router.push('/');
    }
  };

  const handleGoBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 w-full">
      <div className="relative max-w-lg w-full bg-[#111] border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl text-center flex flex-col items-center animate-slide-up">
        {/* Glow accent behind modal */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-40 h-40 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Error Icon */}
        <div className={`p-4 rounded-2xl border mb-6 flex items-center justify-center ${details.accentBg}`}>
          {details.icon}
        </div>

        {/* Short Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
          {details.title}
        </h1>

        {/* Descriptive Message */}
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
          {details.message}
        </p>

        {/* Target URL indicator if present */}
        {url && (
          <div className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-zinc-400 truncate mb-8 text-left">
            <span className="text-zinc-600 block text-[10px] uppercase tracking-wider mb-0.5">Target URL</span>
            <span className="truncate block" title={url}>{url}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            onClick={handleGoBack}
            className="flex-1 px-5 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
          
          <button
            onClick={handleTryAgain}
            className="flex-1 px-5 py-3 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ErrorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/10 border-t-white rounded-full animate-spin" />
      </div>
    }>
      <ErrorContent />
    </Suspense>
  );
}
