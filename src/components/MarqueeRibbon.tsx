'use client';

import { motion } from 'framer-motion';

interface MarqueeRibbonProps {
  items?: string[];
  reverse?: boolean;
  variant?: 'default' | 'accent';
  duration?: number;
}

const DEFAULT_ITEMS = [
  'Packaging Design',
  'Prepress Engineering',
  'CMYK Color Separation',
  'Brand Identity',
  'Print Production',
  'Full-Stack Web',
  'Structural Dielines',
  'Next.js & TypeScript',
];

export default function MarqueeRibbon({
  items = DEFAULT_ITEMS,
  reverse = false,
  variant = 'default',
  duration = 32,
}: MarqueeRibbonProps) {
  const isAccent = variant === 'accent';

  const halfTrackItems = [...items, ...items];

  const renderHalfTrack = (keyPrefix: string) => (
    <div className="flex flex-nowrap items-center shrink-0">
      {halfTrackItems.map((label, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="flex items-center shrink-0">
          <span
            className={`px-6 md:px-8 whitespace-nowrap ${
              idx % 2 === 1
                ? 'font-editorial italic text-lg md:text-xl font-normal tracking-normal'
                : 'font-mono uppercase tracking-[0.18em] text-[11px] md:text-xs font-medium'
            } ${isAccent ? 'text-[#05060A]' : 'text-[#D8E1EE]'}`}
          >
            {label}
          </span>
          <span
            className={`text-xs shrink-0 ${
              isAccent
                ? 'text-[#05060A]/60'
                : idx % 2 === 0
                  ? 'text-[#D4FF00]'
                  : 'text-[#38F2FF]'
            }`}
            aria-hidden="true"
          >
            ✦
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`relative w-full overflow-hidden select-none border-b ${
        isAccent
          ? 'bg-[#D4FF00] border-[#D4FF00] py-3.5 shadow-[0_0_32px_rgba(212,255,0,0.2)]'
          : 'bg-[#080A11] border-[#D8E1EE]/[0.08] py-4'
      }`}
      aria-label="Capabilities marquee"
    >
      {!isAccent && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-[#080A11] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-[#080A11] to-transparent z-10" />
        </>
      )}

      <motion.div
        className="flex flex-nowrap w-max will-change-transform"
        initial={{ x: reverse ? '-50%' : '0%' }}
        animate={{ x: reverse ? '0%' : '-50%' }}
        transition={{
          duration,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'loop',
        }}
      >
        {renderHalfTrack('a')}
        {renderHalfTrack('b')}
      </motion.div>
    </div>
  );
}
