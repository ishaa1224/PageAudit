import React, { ReactNode } from 'react';

interface CardProps {
  title: string;
  value?: string | number;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function Card({ title, value, icon, children, className = '' }: CardProps) {
  return (
    <div className={`bg-[#111] border border-white/10 rounded-xl p-6 flex flex-col justify-between hover:bg-[#141414] transition-colors ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-zinc-400">{title}</span>
        {icon && <div className="p-2 rounded-lg bg-white/5 text-zinc-400">{icon}</div>}
      </div>
      {value !== undefined && (
        <div className="text-2xl font-bold text-white tracking-tight break-words">
          {value}
        </div>
      )}
      {children}
    </div>
  );
}
