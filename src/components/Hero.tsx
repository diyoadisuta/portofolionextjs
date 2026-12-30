'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useCms } from './CmsProvider';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { content } = useCms();
  const { hero } = content;
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE_OUT_EXPO },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="min-h-screen w-full relative overflow-hidden flex flex-col justify-center pt-32 pb-20 lg:pt-36 lg:pb-24 border-b border-[#D8E1EE]/[0.08]"
    >
      {/* Y2K Cyber Grid with radial vignette */}
      <div
        className="absolute inset-0 bg-studio-grid pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 78% 68% at 50% 42%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 68% at 50% 42%, black 25%, transparent 100%)',
        }}
      />

      {/* Restrained high-fashion Y2K rim light */}
      <div className="pointer-events-none absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full bg-[#38F2FF]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-[12%] w-[360px] h-[360px] rounded-full bg-[#D4FF00]/[0.045] blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        {/* Left Column: Classic Editorial + Y2K Chrome */}
        <motion.div
          className="lg:col-span-7 text-left space-y-7"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Top Chrome Eyebrow */}
          <motion.div
            className="flex flex-wrap items-center gap-3"
            variants={itemVariants}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B0D14] border border-[#D8E1EE]/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <span className="text-[#D4FF00] text-[10px]">✦</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8E1EE]">
                {hero.badge}
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38F2FF]/80">
              PRINT // PACKAGING // CODE
            </span>
          </motion.div>

          {/* Masked Display Name: Chrome Sans + Classic Italic Serif */}
          <h1 className="text-5xl sm:text-6xl lg:text-[5.4rem] font-semibold tracking-[-0.04em] leading-[0.96]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-chrome"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: EASE_OUT_EXPO }}
              >
                {hero.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block font-editorial italic font-normal text-[#F4F6FA] tracking-[-0.01em]"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.22, ease: EASE_OUT_EXPO }}
              >
                {hero.lastName}
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl font-medium text-[#D8E1EE] tracking-[-0.01em]"
            variants={itemVariants}
          >
            {hero.subtitle}
          </motion.p>

          {/* Bio */}
          <motion.p
            className="text-sm sm:text-base text-[#8D96A8] leading-relaxed max-w-xl"
            variants={itemVariants}
          >
            {hero.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap items-center gap-3.5 pt-2"
            variants={itemVariants}
          >
            <motion.a
              href={hero.primaryCtaHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="neon-volt-btn group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold tracking-tight transition-all duration-200"
            >
              <span>{hero.primaryCtaLabel}</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
            <motion.a
              href={hero.secondaryCtaHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B0D14]/80 border border-[#D8E1EE]/[0.2] hover:border-[#38F2FF] hover:text-[#38F2FF] text-[#F4F6FA] text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-200"
            >
              {hero.secondaryCtaLabel}
            </motion.a>
          </motion.div>

          {/* Discipline Spec Strip */}
          <motion.div
            className="pt-8 mt-4 border-t border-[#D8E1EE]/[0.1] grid grid-cols-3 gap-6 max-w-lg"
            variants={itemVariants}
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8D96A8] mb-1">
                01 // Prepress
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F4F6FA]">
                CMYK &amp; Spot Color
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8D96A8] mb-1">
                02 // Visuals
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F4F6FA]">
                Packaging &amp; Brand
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8D96A8] mb-1">
                03 // Systems
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F4F6FA]">
                Full-Stack Web
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Chrome-Framed Editorial Portrait with Parallax */}
        <motion.div
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE_OUT_EXPO }}
          style={{ y: portraitY, scale: portraitScale }}
        >
          <div className="relative max-w-md mx-auto">
            {/* Y2K Precision Crop Ticks */}
            <div className="hidden sm:block absolute -top-3 -left-3 w-4 h-4 border-t border-l border-[#D4FF00]/60 pointer-events-none" />
            <div className="hidden sm:block absolute -top-3 -right-3 w-4 h-4 border-t border-r border-[#38F2FF]/60 pointer-events-none" />
            <div className="hidden sm:block absolute -bottom-3 -left-3 w-4 h-4 border-b border-l border-[#38F2FF]/60 pointer-events-none" />
            <div className="hidden sm:block absolute -bottom-3 -right-3 w-4 h-4 border-b border-r border-[#D4FF00]/60 pointer-events-none" />

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="rounded-2xl chrome-card p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85),0_0_40px_-18px_rgba(56,242,255,0.2)]"
            >
              <div className="rounded-xl overflow-hidden bg-[#111522] relative border border-[#D8E1EE]/[0.08]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={hero.photoUrl}
                  alt={`${hero.firstName} ${hero.lastName}`}
                  className="w-full aspect-[4/5] object-cover object-top"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060A]/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Chrome Proof Footer Bar */}
              <div className="mt-2.5 px-2.5 py-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4FF00] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4FF00]" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D8E1EE]">
                    {hero.statusText}
                  </span>
                </div>

                {/* CMYK Registration Swatches */}
                <div className="flex items-center gap-1.5" aria-hidden="true" title="CMYK Color Profile">
                  <span className="w-2 h-2 rounded-full bg-[#38F2FF]" />
                  <span className="w-2 h-2 rounded-full bg-fuchsia-400" />
                  <span className="w-2 h-2 rounded-full bg-[#D4FF00]" />
                  <span className="w-2 h-2 rounded-full bg-[#F4F6FA]" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
