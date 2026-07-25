'use client';

import { motion } from 'framer-motion';

export function LoadingSkeleton() {
  return (
    <div className="mt-16 max-w-5xl mx-auto px-6 w-full space-y-8">
      {/* Loading Banner */}
      <div className="bg-[#FBF8F3] border border-[#DDD3C6] rounded-2xl p-8 shadow-sm relative overflow-hidden flex flex-col items-center text-center">
        {/* Shimmer line */}
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-[#9B7B4A] to-transparent"
        />

        <div className="p-3.5 rounded-full bg-[#EFE7DB] text-[#9B7B4A] mb-4">
          <div className="w-6 h-6 border-2 border-[#9B7B4A] border-t-transparent rounded-full animate-spin" />
        </div>

        <h3 className="font-serif text-2xl font-normal text-[#1E1A17] mb-2">Analyzing Architecture</h3>
        <p className="text-sm font-sans text-[#6E665F] max-w-md font-light">
          Fetching HTML DOM, verifying security parameters, parsing document structure...
        </p>

        {/* Progress bar */}
        <div className="w-full max-w-md h-1 bg-[#EFE7DB] rounded-full mt-6 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '90%' }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            className="h-full bg-[#9B7B4A] rounded-full"
          />
        </div>
      </div>

      {/* Grid Skeleton Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="bg-[#FBF8F3] border border-[#DDD3C6] rounded-2xl p-6 h-36 flex flex-col justify-between animate-pulse">
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 bg-[#EFE7DB] rounded-md" />
              <div className="w-6 h-6 rounded-md bg-[#EFE7DB]" />
            </div>
            <div className="h-7 w-20 bg-[#EFE7DB] rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
