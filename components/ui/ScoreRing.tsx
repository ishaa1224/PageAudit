'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ScoreRingProps {
  score: number;
}

export function ScoreRing({ score }: ScoreRingProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = Math.max(1, Math.floor(score / (duration / 16)));
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [score]);

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  let colorStroke = '#4D7A57'; // Sage green
  let badgeBg = 'bg-[#4D7A57]/10 border-[#4D7A57]/30 text-[#4D7A57]';
  let badgeText = 'Optimal Health';

  if (score < 50) {
    colorStroke = '#A54E42'; // Terracotta red
    badgeBg = 'bg-[#A54E42]/10 border-[#A54E42]/30 text-[#A54E42]';
    badgeText = 'Needs Attention';
  } else if (score < 80) {
    colorStroke = '#B88746'; // Warm amber gold
    badgeBg = 'bg-[#B88746]/10 border-[#B88746]/30 text-[#B88746]';
    badgeText = 'Good Standing';
  }

  return (
    <div className="flex flex-col items-center justify-center p-2">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* SVG Ring */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#EFE7DB"
            strokeWidth="6"
            fill="transparent"
          />
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            stroke={colorStroke}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>

        {/* Center score */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="font-serif text-5xl font-normal tracking-tight text-[#1E1A17]">
            {displayScore}
          </span>
          <span className="text-[10px] font-sans font-medium text-[#6E665F] uppercase tracking-widest mt-1">
            Audit Score
          </span>
        </div>
      </div>

      <div className={`mt-5 px-4 py-1.5 rounded-full text-xs font-sans tracking-wider uppercase border ${badgeBg}`}>
        {badgeText}
      </div>
    </div>
  );
}
