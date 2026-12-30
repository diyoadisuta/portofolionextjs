'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4FF00] via-[#38F2FF] to-[#D4FF00] origin-left z-[60] pointer-events-none shadow-[0_0_12px_rgba(212,255,0,0.65)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
