"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  shape: "star" | "diamond" | "plus";
}

const colors = [
  "#FBBF24", // amber-400 (gold)
  "#818CF8", // indigo-400
  "#38BDF8", // sky-400
  "#FCD34D", // amber-300
];

const shapes = ["star", "diamond", "plus"] as const;

export function KnowledgeSparkCursor() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let lastSpawnTime = 0;

    const onMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);

      const now = Date.now();
      // Throttle spawning to avoid too many particles (~every 50ms)
      if (now - lastSpawnTime > 50) {
        lastSpawnTime = now;
        
        const newParticle: Particle = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        };

        setParticles((prev) => [...prev, newParticle]);

        // Cleanup particle after animation (800ms)
        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
        }, 800);
      }
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [isVisible]);

  // Only render on devices with a pointer (no touch)
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  const renderShape = (shape: Particle["shape"], color: string) => {
    if (shape === "plus") {
      return (
        <svg width="10" height="10" viewBox="0 0 10 10" className="opacity-80">
          <path d="M4 0h2v10H4z" fill={color} />
          <path d="M0 4h10v2H0z" fill={color} />
        </svg>
      );
    }
    if (shape === "diamond") {
      return (
        <svg width="8" height="8" viewBox="0 0 8 8" className="opacity-80">
          <path d="M4 0l4 4-4 4-4-4 4-4z" fill={color} />
        </svg>
      );
    }
    // star
    return (
      <svg width="12" height="12" viewBox="0 0 12 12" className="opacity-80">
        <path
          d="M6 0l1.5 4.5 4.5 1.5-4.5 1.5L6 12l-1.5-4.5L0 6l4.5-1.5z"
          fill={color}
        />
      </svg>
    );
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{
              opacity: 1,
              scale: 1,
              x: p.x - 6, // center offset
              y: p.y - 6,
              rotate: Math.random() * 90 - 45,
            }}
            animate={{
              opacity: 0,
              scale: 0.2,
              y: p.y + 40 + Math.random() * 20, // drift slightly downward
              x: p.x - 6 + (Math.random() * 20 - 10), // slight horizontal drift
              rotate: Math.random() * 180 - 90,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="absolute"
            style={{
              filter: `drop-shadow(0 0 8px ${p.color}80)`,
            }}
          >
            {renderShape(p.shape, p.color)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
