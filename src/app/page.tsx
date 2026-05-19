"use client";

import Header from "@/components/store/Header";
import Hero from "@/components/store/Hero";
import BentoGrid from "@/components/store/BentoGrid";
import ContentSection from "@/components/store/ContentSection";
import Footer from "@/components/store/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <Header />

      <main className="flex-1">
        <Hero />
        <BentoGrid />
        <ContentSection />
      </main>

      <Footer />
    </div>
  );
}
