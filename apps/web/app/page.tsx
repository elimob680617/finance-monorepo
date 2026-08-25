import Header from '@/components/layout/necessities/Header';
import Footer from '@/components/layout/necessities/Footer';
import React from 'react';
import Hero from '@/components/layout/necessities/Hero';
import Features from '@/components/layout/necessities/Features';
import Stats from '@/components/layout/necessities/Stats';
import Testimonials from '@/components/layout/necessities/Testimonials';
import CTA from '@/components/layout/necessities/CTA';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <Header />
      <main>
        {/* <HomeContent /> */}

        <Hero />
        <Features />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
