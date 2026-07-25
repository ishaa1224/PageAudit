'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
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
}

const ERROR_MAP: Record<string, ErrorDetail> = {
  InvalidUrlError: {
    title: 'Invalid URL',
    message: 'Please enter a valid URL (e.g., https://example.com).',
    icon: <AlertTriangle className="w-8 h-8 text-[#B88746] stroke-[1.5]" />,
  },
  NotFoundError: {
    title: 'Page Not Found',
    message: 'The requested webpage could not be found. Please check the URL and try again.',
    icon: <FileQuestion className="w-8 h-8 text-[#A54E42] stroke-[1.5]" />,
  },
  ForbiddenError: {
    title: 'Access Restricted',
    message: 'Access to this webpage is restricted.',
    icon: <Lock className="w-8 h-8 text-[#B88746] stroke-[1.5]" />,
  },
  ConnectionError: {
    title: 'Unable to Connect',
    message: "Couldn't reach the website. Please check the URL or your internet connection.",
    icon: <WifiOff className="w-8 h-8 text-[#A54E42] stroke-[1.5]" />,
  },
  TimeoutError: {
    title: 'Request Timed Out',
    message: 'The website took too long to respond. Please try again later.',
    icon: <Clock className="w-8 h-8 text-[#B88746] stroke-[1.5]" />,
  },
  NonHtmlError: {
    title: 'Unsupported Content',
    message: "This URL doesn't point to an HTML webpage. Please enter a webpage URL.",
    icon: <FileCode className="w-8 h-8 text-[#9B7B4A] stroke-[1.5]" />,
  },
  SSLError: {
    title: 'Secure Connection Failed',
    message: "Couldn't establish a secure connection to the website.",
    icon: <ShieldAlert className="w-8 h-8 text-[#A54E42] stroke-[1.5]" />,
  },
  ServerError: {
    title: 'Server Error',
    message: 'The website encountered an internal server error. Please try again later.',
    icon: <Server className="w-8 h-8 text-[#A54E42] stroke-[1.5]" />,
  },
  UnknownError: {
    title: 'Something Went Wrong',
    message: 'An unexpected error occurred while processing the URL. Please try again.',
    icon: <AlertOctagon className="w-8 h-8 text-[#A54E42] stroke-[1.5]" />,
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
    <div className="min-h-[80vh] flex items-center justify-center p-6 w-full relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-md w-full bg-[#FBF8F3] border border-[#DDD3C6] rounded-2xl p-8 sm:p-10 shadow-[0_4px_30px_rgba(30,26,23,0.06)] text-center flex flex-col items-center"
      >
        {/* Error Icon badge */}
        <div className="p-4 rounded-2xl bg-[#EFE7DB] border border-[#DDD3C6] mb-6 flex items-center justify-center">
          {details.icon}
        </div>

        {/* Title */}
        <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#1E1A17] tracking-tight mb-3">
          {details.title}
        </h1>

        {/* Message */}
        <p className="text-[#6E665F] font-sans text-sm leading-relaxed mb-6 font-light">
          {details.message}
        </p>

        {/* Target URL Badge */}
        {url && (
          <div className="w-full bg-[#EFE7DB]/60 border border-[#DDD3C6] rounded-xl px-4 py-3 text-xs font-mono text-[#1E1A17] truncate mb-8 text-left">
            <span className="text-[10px] font-sans font-medium text-[#6E665F] uppercase tracking-widest block mb-1">Target URL</span>
            <span className="truncate block" title={url}>{url}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={handleGoBack}
            className="flex-1 px-5 py-3.5 rounded-xl border border-[#DDD3C6] bg-[#EFE7DB] hover:bg-[#E5DACB] text-[#1E1A17] font-sans font-medium text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Go Back
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={handleTryAgain}
            className="flex-1 px-5 py-3.5 rounded-xl bg-[#9B7B4A] hover:bg-[#85673C] text-[#FBF8F3] font-sans font-medium text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Try Again
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

export default function ErrorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#9B7B4A] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ErrorContent />
    </Suspense>
  );
}
