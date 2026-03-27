"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function LegacyHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // We track the scroll over a 300vh container.
  // The first 100vh holds the text fixed.
  // As the user scrolls through the 300vh, the text scales up massively.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scale from 1 to 100 on scroll. We want it to grow exponentially so the "hole" at the end covers the screen entirely.
  // Using an array of numbers to create an exponential growth curve.
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [1, 3, 20, 150]);
  
  // Fade out the text opacity towards the very end as it clips past the camera
  const opacity = useTransform(scrollYProgress, [0.8, 1], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* The Text Mask Layer */}
        <motion.div
          style={{ scale, opacity }}
          className="relative z-10 font-bold tracking-tighter text-center"
        >
          <span 
            className="text-[12vw] leading-none"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&h=1080&fit=crop&q=80")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
              filter: "grayscale(80%) sepia(20%) brightness(0.8)",
            }}
          >
            OUR LEGACY
          </span>
        </motion.div>

        {/* Ambient background that sits under the text mask */}
        <div className="absolute inset-0 z-0 bg-black" />
        
        {/* Hint to scroll */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/40 flex flex-col items-center gap-2"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
        >
          <span className="text-xs uppercase tracking-[0.3em] font-medium">Scroll to enter</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
