'use client';

import { motion } from 'framer-motion';
import { useCms } from './CmsProvider';
import { ServiceIconKey } from '@/lib/cms-types';

function renderServiceIcon(iconKey: ServiceIconKey) {
  switch (iconKey) {
    case 'box':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      );
    case 'palette':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"
          />
        </svg>
      );
    case 'layout':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 4v16M15 4v16M4 10h16" />
        </svg>
      );
    case 'target':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5" strokeWidth={1.5} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v20M2 12h20" />
        </svg>
      );
    case 'bulb':
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      );
    case 'pen':
    default:
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
          />
        </svg>
      );
  }
}

export default function Services() {
  const { content } = useCms();
  const { services } = content;

  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 lg:px-8 bg-[#080A11] relative border-b border-[#D8E1EE]/[0.08] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 mb-16"
        >
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38F2FF] mb-3 flex items-center gap-2">
              <span>✦</span>
              <span>04 // Capabilities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-chrome">
              {services.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#8D96A8] leading-relaxed">
              {services.subtitle}
            </p>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#38F2FF]/40 via-[#D8E1EE]/15 to-transparent origin-left"
          />
        </motion.div>

        {/* Architectural Chrome 1px Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D8E1EE]/[0.1] border border-[#D8E1EE]/[0.12] rounded-2xl overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          {services.items.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group bg-[#0B0D14] hover:bg-[#111522] transition-colors duration-300 p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-11 h-11 rounded-xl bg-[#D8E1EE]/[0.04] border border-[#D8E1EE]/[0.12] flex items-center justify-center text-[#D8E1EE] group-hover:text-[#D4FF00] group-hover:border-[#D4FF00]/40 group-hover:scale-105 group-hover:-rotate-3 transition-all duration-300">
                    {renderServiceIcon(service.iconKey)}
                  </div>
                  <span className="font-mono text-xs text-[#8D96A8]/55 group-hover:text-[#38F2FF] transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#F4F6FA] mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-[#8D96A8] leading-relaxed mb-7">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-8">
                  {service.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-[11px] font-mono text-[#D8E1EE]/85 bg-[#D8E1EE]/[0.04] border border-[#D8E1EE]/[0.09] rounded-md"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#D8E1EE] group-hover:text-[#D4FF00] transition-colors pt-4 border-t border-[#D8E1EE]/[0.08]"
              >
                <span>Inquire Service</span>
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
