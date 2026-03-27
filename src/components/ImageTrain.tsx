"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";

const campusImages = [
  "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop",
];

// Double the images for seamless infinite scroll
const allImages = [...campusImages, ...campusImages];

export function ImageTrain() {
  const controls = useAnimationControls();
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPaused) {
      controls.start({
        x: "-50%",
        transition: { duration: 25, repeat: Infinity, ease: "linear", repeatType: "loop" },
      });
    } else {
      controls.stop();
    }
  }, [isPaused, controls]);

  return (
    <section className="relative w-full py-16 overflow-hidden">
      {/* Section label */}
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-indigo-400/60 font-semibold">
          Campus Life
        </p>
      </div>

      {/* Marquee container */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => { setIsPaused(false); setHoveredIndex(null); }}
      >
        {/* Edge fades */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={controls}
          className="flex gap-5"
          style={{ width: "fit-content" }}
        >
          {allImages.map((src, i) => (
            <motion.div
              key={i}
              className="relative flex-shrink-0 rounded-2xl overflow-hidden border border-white/5 cursor-pointer"
              style={{ width: 320, height: 210 }}
              animate={{
                scale: hoveredIndex === i ? 1.08 : 1,
                zIndex: hoveredIndex === i ? 20 : 1,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Campus ${(i % campusImages.length) + 1}`}
                className="w-full h-full object-cover transition-all duration-500"
                style={{
                  filter: hoveredIndex === i
                    ? "grayscale(0%) brightness(1.1)"
                    : "grayscale(80%) sepia(20%) hue-rotate(180deg) brightness(0.8)",
                }}
              />
              {/* Hover glow border */}
              {hoveredIndex === i && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 rounded-2xl border-2 border-indigo-400/50 pointer-events-none"
                  style={{ boxShadow: "0 0 30px rgba(99,102,241,0.3)" }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
