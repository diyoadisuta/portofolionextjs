'use client';

import { motion } from 'framer-motion';
import { useCms } from './CmsProvider';

export default function About() {
  const { content } = useCms();
  const { about } = content;

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 lg:px-8 bg-[#05060A] relative border-b border-[#D8E1EE]/[0.08] scroll-mt-20"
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
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4FF00] mb-3 flex items-center gap-2">
              <span>✦</span>
              <span>01 // Profile</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-chrome">
              {about.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#8D96A8] leading-relaxed">
              {about.subtitle}
            </p>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#D4FF00]/40 via-[#D8E1EE]/15 to-transparent origin-left"
          />
        </motion.div>

        {/* Bio + Precision Chrome Skill Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-editorial italic font-normal text-[#F4F6FA] tracking-normal">
              {about.bioTitle}
            </h3>
            <div className="space-y-5 text-[#8D96A8] text-sm md:text-base leading-relaxed">
              {about.bioParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'text-[#D8E1EE] text-base md:text-lg' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Skills Spec Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            {/* Creative Skills */}
            <motion.div
              className="rounded-2xl chrome-card p-6 md:p-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D8E1EE]/[0.08]">
                <h4 className="text-sm font-semibold tracking-wide text-[#F4F6FA] uppercase">
                  Creative Specialties
                </h4>
                <span className="font-mono text-[11px] text-[#38F2FF]">01 // DESIGN</span>
              </div>
              <div className="space-y-5">
                {about.creativeSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-baseline mb-2 text-sm">
                      <span className="text-[#D8E1EE] font-medium">{skill.name}</span>
                      <span className="font-mono text-xs text-[#38F2FF]">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-[#D8E1EE]/[0.08] h-[3px] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#38F2FF] to-[#D8E1EE] rounded-full shadow-[0_0_10px_rgba(56,242,255,0.5)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Technical Skills */}
            <motion.div
              className="rounded-2xl chrome-card p-6 md:p-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D8E1EE]/[0.08]">
                <h4 className="text-sm font-semibold tracking-wide text-[#F4F6FA] uppercase">
                  Technical &amp; Prepress
                </h4>
                <span className="font-mono text-[11px] text-[#D4FF00]">02 // PRODUCTION</span>
              </div>
              <div className="space-y-5">
                {about.technicalSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-baseline mb-2 text-sm">
                      <span className="text-[#D8E1EE] font-medium">{skill.name}</span>
                      <span className="font-mono text-xs text-[#D4FF00]">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-[#D8E1EE]/[0.08] h-[3px] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#D4FF00] to-[#38F2FF] rounded-full shadow-[0_0_10px_rgba(212,255,0,0.45)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Editorial Timeline Ledger */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8D96A8] mb-2">
                Chronology
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-chrome">
                {about.timelineHeading}
              </h3>
            </div>
            <div className="flex items-center gap-4 font-mono text-[11px] text-[#8D96A8]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF00]" />
                Experience
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38F2FF]" />
                Education
              </span>
            </div>
          </div>

          <div className="border-y border-[#D8E1EE]/[0.1] divide-y divide-[#D8E1EE]/[0.08]">
            {about.timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.45, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 px-3 -mx-3 rounded-xl hover:bg-[#D8E1EE]/[0.03] transition-colors"
              >
                {/* Year & Type */}
                <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-2">
                  <span className="font-mono text-xs text-[#D8E1EE] tracking-tight">
                    {item.year}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border ${
                      item.type === 'experience'
                        ? 'text-[#D4FF00] border-[#D4FF00]/30 bg-[#D4FF00]/[0.07]'
                        : 'text-[#38F2FF] border-[#38F2FF]/30 bg-[#38F2FF]/[0.07]'
                    }`}
                  >
                    {item.type === 'experience' ? 'Work' : 'Education'}
                  </span>
                </div>

                {/* Role & Organization */}
                <div className="lg:col-span-4">
                  <h4 className="text-base md:text-lg font-semibold text-[#F4F6FA] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs md:text-sm text-[#8D96A8] mt-1">
                    {item.place}
                  </p>
                </div>

                {/* Description */}
                <div className="lg:col-span-5">
                  <p className="text-sm text-[#8D96A8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
