'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useCms } from './CmsProvider';
import { ContactIconKey, AvailabilityItem } from '@/lib/cms-types';

function renderChannelIcon(iconKey: ContactIconKey) {
  switch (iconKey) {
    case 'email':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      );
    case 'phone':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      );
    case 'github':
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case 'globe':
    default:
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
          />
        </svg>
      );
  }
}

function getDotClass(color: AvailabilityItem['color']) {
  switch (color) {
    case 'purple':
      return 'bg-[#38F2FF] shadow-[0_0_8px_rgba(56,242,255,0.7)]';
    case 'amber':
      return 'bg-amber-400';
    case 'rose':
      return 'bg-rose-400';
    case 'emerald':
    default:
      return 'bg-[#D4FF00] shadow-[0_0_8px_rgba(212,255,0,0.7)]';
  }
}

export default function Contact() {
  const { content } = useCms();
  const { contact } = content;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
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
              <span>05 // Inquiries</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-chrome">
              {contact.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#8D96A8] leading-relaxed lg:text-right">
              {contact.subtitle}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Chrome Studio Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl chrome-card p-7 md:p-9"
                >
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8D96A8] mb-2"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-[#05060A] border border-[#D8E1EE]/[0.14] focus:border-[#38F2FF] rounded-xl text-[#F4F6FA] placeholder-[#8D96A8]/45 focus:outline-none transition-colors text-sm"
                          placeholder="Your full name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8D96A8] mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-[#05060A] border border-[#D8E1EE]/[0.14] focus:border-[#38F2FF] rounded-xl text-[#F4F6FA] placeholder-[#8D96A8]/45 focus:outline-none transition-colors text-sm"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8D96A8] mb-2"
                      >
                        Project Brief
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="w-full px-4 py-3 bg-[#05060A] border border-[#D8E1EE]/[0.14] focus:border-[#38F2FF] rounded-xl text-[#F4F6FA] placeholder-[#8D96A8]/45 focus:outline-none transition-colors text-sm resize-none"
                        placeholder="Share details about your packaging specs, brand scope, or web project..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="neon-volt-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full disabled:opacity-60 font-semibold text-sm transition-all duration-200"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <span>&rarr;</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl chrome-card p-10 text-center flex flex-col items-center justify-center min-h-[380px]"
                >
                  <div className="w-12 h-12 rounded-full bg-[#D4FF00]/10 border border-[#D4FF00]/40 flex items-center justify-center mb-5 text-[#D4FF00]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  <h3 className="text-2xl font-semibold text-[#F4F6FA] mb-2">
                    Message Received
                  </h3>

                  <p className="text-[#8D96A8] text-sm max-w-sm mb-7 leading-relaxed">
                    Thank you for reaching out. I&apos;ll review your brief and respond within 24 business hours.
                  </p>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 rounded-full bg-[#D8E1EE]/[0.08] hover:bg-[#38F2FF] hover:text-[#05060A] text-[#F4F6FA] text-xs font-mono uppercase tracking-[0.14em] transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Direct Channels & Availability */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8D96A8] mb-4">
                Direct Channels
              </div>
              <div className="border-y border-[#D8E1EE]/[0.1] divide-y divide-[#D8E1EE]/[0.08]">
                {contact.channels.map((method, index) => (
                  <a
                    key={index}
                    href={method.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-4 flex items-center justify-between gap-4 hover:bg-[#D8E1EE]/[0.03] px-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#0B0D14] border border-[#D8E1EE]/[0.12] flex items-center justify-center text-[#8D96A8] group-hover:text-[#D4FF00] group-hover:border-[#D4FF00]/40 transition-colors flex-shrink-0">
                        {renderChannelIcon(method.iconKey)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8D96A8]">
                          {method.title}
                        </div>
                        <div className="text-sm font-medium text-[#F4F6FA] group-hover:text-[#38F2FF] transition-colors truncate">
                          {method.value}
                        </div>
                      </div>
                    </div>

                    <svg
                      className="w-4 h-4 text-[#8D96A8] group-hover:text-[#D4FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Board */}
            <div className="rounded-2xl chrome-card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F6FA] mb-4">
                {contact.availabilityTitle}
              </div>
              <ul className="space-y-3 text-sm text-[#8D96A8]">
                {contact.availabilityItems.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${getDotClass(item.color)}`} />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
