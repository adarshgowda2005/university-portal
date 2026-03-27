"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const facilities = [
  {
    title: "Advanced AI & Computing Labs",
    desc: "Equipped with the latest NVIDIA GPUs and enterprise-grade networking for uncompromised research.",
    bg: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=800&fit=crop",
    accent: "#6366F1", // indigo
  },
  {
    title: "Modern Central Library",
    desc: "A three-story digital and physical repository featuring over 50,000 volumes and global journal access.",
    bg: "https://images.unsplash.com/photo-1568667256549-094345857637?w=1200&h=800&fit=crop",
    accent: "#06B6D4", // cyan
  },
  {
    title: "Smart Classrooms",
    desc: "Interactive flat panels, acoustic engineering, and ergonomic seating for maximum engagement.",
    bg: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop",
    accent: "#EAFC69", // yellow/lime
  },
  {
    title: "Olympic-Grade Sports Complex",
    desc: "Indoor basketball, synthetic athletic tracks, and a state-of-the-art gymnasium.",
    bg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=800&fit=crop",
    accent: "#F43F5E", // rose
  },
];

export function StickyHorizontalScroll() {
  const targetRef = useRef<HTMLDivElement>(null);
  
  // Tie scroll progress to horizontal translation
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Moves from 0 to -75% because there are 4 panels (each is 100vw). 400vw total width.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section 
      ref={targetRef} 
      className="relative h-[400vh] bg-black hidden md:block" // Hidden on mobile, fallback below
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-0 w-[400vw] h-full">
          {facilities.map((fac, i) => {
            // Parallax for the background image inside each panel
            return <Card key={i} facility={fac} />;
          })}
        </motion.div>
      </div>
    </section>
  );
}

// Separate component to hook into scroll for standard vertical mobile view
export function HorizontalScrollFallback() {
  return (
    <section className="bg-black py-16 px-4 md:hidden flex flex-col gap-8">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold text-indigo-400">
          Infrastructure
        </p>
        <h2 className="text-3xl font-bold mt-2">World-Class Campus</h2>
      </div>
      {facilities.map((fac, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[400px] rounded-3xl overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={fac.bg} 
            alt={fac.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Overlay mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <div className="w-12 h-1 bg-white mb-4" style={{ backgroundColor: fac.accent }} />
            <h3 className="text-2xl font-bold text-white mb-2">{fac.title}</h3>
            <p className="text-sm text-white/70">{fac.desc}</p>
          </div>
        </motion.div>
      ))}
    </section>
  );
}

// Individual Card for the Desktop Horizontal Scroll
function Card({ facility }: { facility: typeof facilities[0] }) {
  return (
    <div className="group relative h-full w-[100vw] overflow-hidden flex items-center justify-center p-8 md:p-24">
      {/* Background Image with slight scale/brightness animation on hover */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={facility.bg}
          alt={facility.title}
          className="object-cover w-full h-full opacity-60 scale-100 group-hover:scale-105 group-hover:opacity-40 transition-all duration-[1.5s]"
        />
        {/* Vignette & Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl">
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div 
              className="w-16 h-1 mb-6 rounded-full" 
              style={{ backgroundColor: facility.accent, boxShadow: `0 0 20px ${facility.accent}` }} 
            />
            <h3 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-6 leading-tight">
              {facility.title}
            </h3>
            <p className="text-lg md:text-2xl text-white/70 max-w-2xl font-light">
              {facility.desc}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
