"use client";

import Header from "@/components/store/Header";
import PromoBanner from "@/components/store/PromoBanner";
import Hero from "@/components/store/Hero";
import BentoGrid from "@/components/store/BentoGrid";
import DigitalProducts from "@/components/store/DigitalProducts";
import TrustSection from "@/components/store/TrustSection";
import ContentSection from "@/components/store/ContentSection";
import Footer from "@/components/store/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050505] overflow-x-hidden">
      <Header />
      <PromoBanner />

      {/* Spacer for fixed header (h-16) + promo banner (h-8) */}
      <div className="h-24" />

      <main className="flex-1">
        <Hero />
        <DigitalProducts />
        <BentoGrid />
        <TrustSection />
        <ContentSection />
      </main>

      <Footer />
    </div>
  );
}
