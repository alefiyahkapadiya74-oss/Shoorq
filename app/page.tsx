'use client';

import { useState } from 'react';
import LoadingScreen from '@/components/ui/LoadingScreen';
import CustomCursor from '@/components/ui/CustomCursor';
import SmoothScroll from '@/components/ui/SmoothScroll';
import ScrollProgressBar from '@/components/ui/ScrollProgressBar';
import WhatsAppConcierge from '@/components/ui/WhatsAppConcierge';
import ConsultationModal from '@/components/ui/ConsultationModal';

import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';

import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ComparisonTool from '@/components/tools/ComparisonTool';
import ProcessSection from '@/components/sections/ProcessSection';
import FAQSection from '@/components/sections/FAQSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<string | undefined>(undefined);

  const handleOpenBooking = (details?: string) => {
    if (details) setModalPrefill(details);
    setIsModalOpen(true);
  };

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <CustomCursor />
      <ScrollProgressBar />

      <SmoothScroll>
        <div
          className="min-h-screen bg-charcoal text-ivory flex flex-col font-sans"
          style={{ '--selection-bg': 'var(--color-sage)', '--selection-color': 'var(--color-charcoal)' } as React.CSSProperties}
        >
          {/* Sticky Glass Navigation */}
          <Navigation />

          <main className="flex-grow">
            {/* 1. Full-Screen Luxury Hero with Dubai Visual Showcase */}
            <HeroSection onOpenBooking={() => handleOpenBooking()} />

            {/* 2. About SHROOQ — brand story, jurisdictions, advantages */}
            <AboutSection />

            {/* 3. Premium Services Portfolio */}
            <ServicesSection />

            {/* 4. Free Zone vs Mainland vs Offshore Comparison Matrix */}
            <ComparisonTool />

            {/* 5. 5-Step Business Setup Process Timeline */}
            <ProcessSection />

            {/* 6. Interactive FAQ */}
            <FAQSection />

            {/* 7. Dedicated Contact Us Section at Bottom of Website */}
            <ContactSection />
          </main>

          {/* Premium Footer with official branding & authentic contact */}
          <Footer />

          {/* Floating WhatsApp Concierge Button */}
          <WhatsAppConcierge />

          {/* Consultation Booking Modal */}
          <ConsultationModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setModalPrefill(undefined);
            }}
            prefilledSummary={modalPrefill}
          />
        </div>
      </SmoothScroll>
    </>
  );
}
