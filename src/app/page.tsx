"use client";

import { Hero } from "@/components/Hero";
import { ImageTrain } from "@/components/ImageTrain";
import { BentoGrid } from "@/components/BentoGrid";
import { TrustRibbon } from "@/components/TrustRibbon";
import { StickyHorizontalScroll, HorizontalScrollFallback } from "@/components/StickyHorizontalScroll";

export default function Home() {
  return (
    <>
      {/* 1. Interactive Knowledge Cosmos Hero */}
      <Hero />

      {/* 2. Infinite Image Marquee */}
      <ImageTrain />

      {/* 3. Interactive Bento Grid */}
      <BentoGrid />

      {/* 4. Legacy of Excellence Trust Ribbon */}
      <TrustRibbon />

      {/* 5. Sticky Horizontal Scroll Showcase (Desktop) */}
      <StickyHorizontalScroll />
      
      {/* 6. Vertical Stack Showcase Fallback (Mobile) */}
      <HorizontalScrollFallback />
    </>
  );
}
