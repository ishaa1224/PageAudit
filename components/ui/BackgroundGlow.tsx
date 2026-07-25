'use client';

import { motion } from 'framer-motion';

export function BackgroundGlow() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#F6F2EA]">
      {/* Floating Fluffy Cloud 1: Soft Peach & Champagne */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.55, 0.75, 0.55],
          x: [0, 25, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-[#F4E3D3]/80 via-[#F7ECE1]/70 to-[#F1E0CE]/60 rounded-full blur-[140px]"
      />

      {/* Floating Fluffy Cloud 2: Pale Rose & Warm Cream */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.45, 0.65, 0.45],
          x: [0, -30, 0],
          y: [0, 25, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute top-1/4 -left-40 w-[750px] h-[750px] bg-gradient-to-br from-[#F5E6DA]/70 via-[#EFE0D3]/60 to-[#F6EEE5]/50 rounded-full blur-[160px]"
      />

      {/* Floating Fluffy Cloud 3: Light Gold & Warm Ivory */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.4, 0.6, 0.4],
          x: [0, 30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
        className="absolute top-1/2 -right-40 w-[700px] h-[700px] bg-gradient-to-bl from-[#EFE3D5]/70 via-[#F3E7DB]/60 to-[#F6F2EA]/50 rounded-full blur-[160px]"
      />

      {/* Soft Ambient Center Radiance */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#F7EFE6]/50 rounded-full blur-[120px]" />
    </div>
  );
}
