"use client";

import Hero from "@/components/layout/necessities/Hero";
import Features from "@/components/layout/necessities/Features";
import Stats from "@/components/layout/necessities/Stats";
import Testimonials from "@/components/layout/necessities/Testimonials";
import CTA from "@/components/layout/necessities/CTA";

function HomeContent() {
  return (
    <>
      <Hero />
      <Features />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  );
}

export default HomeContent;
