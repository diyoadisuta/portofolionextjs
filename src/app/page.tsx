'use client';

import { CmsProvider } from '@/components/CmsProvider';
import ScrollProgress from '@/components/ScrollProgress';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import MarqueeRibbon from '@/components/MarqueeRibbon';
import About from '@/components/About';
import Portfolio from '@/components/Portfolio';
import DesignGallery from '@/components/DesignGallery';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const CTA_MARQUEE_ITEMS = [
  'Open for Packaging Projects',
  'Prepress & Color Accuracy',
  'Let’s Build Something Precise',
  'Brand Identity & Print',
  'Full-Stack Web Development',
  'Available for Collaboration',
];

export default function Home() {
  return (
    <CmsProvider>
      <ScrollProgress />
      <main className="w-full overflow-x-hidden">
        <Navigation />
        <Hero />
        <MarqueeRibbon />
        <About />
        <Portfolio />
        <DesignGallery />
        <Services />
        <MarqueeRibbon items={CTA_MARQUEE_ITEMS} reverse variant="accent" />
        <Contact />
        <Footer />
      </main>
    </CmsProvider>
  );
}
