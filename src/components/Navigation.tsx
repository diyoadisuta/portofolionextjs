'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Code', href: '#portfolio', id: 'portfolio' },
  { name: 'Gallery', href: '#gallery', id: 'gallery' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => {
      NAV_ITEMS.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05060A]/80 backdrop-blur-xl border-b border-[#D8E1EE]/[0.1] py-3.5'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        {/* Chrome Classic Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-[#F4F6FA] font-semibold tracking-[-0.03em] text-lg"
        >
          <span className="text-[#D4FF00] text-sm transition-transform duration-300 group-hover:rotate-45">
            ✦
          </span>
          <span className="text-chrome">Dio Adista</span>
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8D96A8] ml-1 pl-2.5 border-l border-[#D8E1EE]/15">
            2K26
          </span>
        </a>

        {/* Desktop Chrome Pill Menu */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#0B0D14]/85 border border-[#D8E1EE]/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-4 py-1.5 text-xs font-medium tracking-wide rounded-full transition-colors duration-200 ${
                  isActive ? 'text-[#05060A] font-semibold' : 'text-[#8D96A8] hover:text-[#F4F6FA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-[#D4FF00] rounded-full -z-10 shadow-[0_0_16px_rgba(212,255,0,0.35)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                {item.name}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#0B0D14] text-[#F4F6FA] border border-[#D8E1EE]/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-[#38F2FF] hover:text-[#38F2FF] hover:shadow-[0_0_18px_rgba(56,242,255,0.22)] transition-all duration-200"
          >
            <span>Let&apos;s Talk</span>
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 bg-[#0B0D14] border border-[#D8E1EE]/15 rounded-full focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <motion.span
            className="w-4 h-[1.5px] bg-[#D4FF00] block"
            animate={isOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="w-4 h-[1.5px] bg-[#38F2FF] block"
            animate={isOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden absolute top-full left-0 right-0 bg-[#05060A]/95 backdrop-blur-xl border-b border-[#D8E1EE]/[0.12]"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className="flex flex-col px-6 py-6 divide-y divide-[#D8E1EE]/[0.08]">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`py-3.5 flex items-center justify-between text-base font-medium transition-colors ${
                      isActive ? 'text-[#D4FF00]' : 'text-[#8D96A8] hover:text-[#F4F6FA]'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#8D96A8]/60">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {item.name}
                    </span>
                    {isActive && <span className="text-[#D4FF00] text-xs">✦</span>}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
