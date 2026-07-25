'use client';

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  title: string;
  value?: string | number;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
  badge?: string;
  accentColor?: string;
}

export function Card({ title, value, icon, children, className = '', badge, accentColor }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.25 } }}
      className={`relative bg-[#FDFBF7] border border-[#E3D9CC] rounded-3xl p-6 shadow-[0_8px_30px_rgb(30,26,23,0.03)] flex flex-col justify-between group hover:border-[#D5C9BB] transition-all duration-300 ${className}`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-sans font-medium uppercase tracking-widest text-[#6E665F]">
          {title}
        </span>
        {icon && (
          <div className="p-2.5 rounded-2xl bg-[#EFE6DC] text-[#9B7B4A]">
            {icon}
          </div>
        )}
      </div>

      {/* Main Value */}
      {value !== undefined && (
        <div className="flex items-baseline justify-between gap-2 mt-1">
          <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1E1A17] tracking-tight break-words">
            {value}
          </span>
          {badge && (
            <span className="text-[10px] font-sans font-medium tracking-wider px-2.5 py-0.5 rounded-full bg-[#EFE6DC] text-[#9B7B4A] border border-[#E3D9CC]">
              {badge}
            </span>
          )}
        </div>
      )}

      {/* Children content */}
      {children}
    </motion.div>
  );
}
