"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Atom, GraduationCap, BookOpen, Sparkles, Globe } from "lucide-react";

/* ─── Floating Parallax Artifacts (Upgraded) ─── */
const artifacts = [
  { icon: <Atom className="w-12 h-12" />, x: "8%",  y: "22%", speed: 0.04, delay: 0,   dur: 5,   glow: "#6366F1" },
  { icon: <GraduationCap className="w-14 h-14" />, x: "82%", y: "12%", speed: -0.03, delay: 0.5, dur: 6,   glow: "#06B6D4" },
  { icon: <BookOpen className="w-11 h-11" />,  x: "72%", y: "72%", speed: 0.05, delay: 1,   dur: 5.5, glow: "#818CF8" },
  { icon: <Globe className="w-13 h-13" />,     x: "12%", y: "78%", speed: -0.04, delay: 0.3, dur: 7,   glow: "#A78BFA" },
  { icon: <Sparkles className="w-10 h-10" />,  x: "48%", y: "18%", speed: 0.035, delay: 0.8, dur: 6.5, glow: "#38BDF8" },
];

/* ─── Magnetic CTA Button ─── */
function MagneticButton({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
      y.set((e.clientY - (rect.top + rect.height / 2)) * 0.3);
    },
    [x, y]
  );

  const handleLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);
  const isPrimary = variant === "primary";

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.06, y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className={`relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm overflow-hidden transition-shadow duration-300 group ${
        isPrimary
          ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-lg hover:shadow-[0_0_40px_rgba(99,102,241,0.5)]"
          : "bg-white/5 backdrop-blur-md border border-white/15 text-white hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
      }`}
    >
      {isPrimary && (
        <span className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.a>
  );
}

/* ─── Main Hero Component ─── */
export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  const textContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };
  const textItem = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: {
      opacity: 1, y: 0, filter: "blur(0px)",
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 1. PULSING BASE GRADIENT */}
      <div className="absolute inset-0 hero-pulse-bg" />

      {/* 2. MOUSE-TRACKING RADIAL GLOW */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-70"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(99,102,241,0.18), transparent 55%)`,
        }}
      />

      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/6 rounded-full blur-[120px] pointer-events-none" />

      {/* 3. FLOATING PARALLAX ARTIFACTS (Upgraded) */}
      {artifacts.map((art, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-auto cursor-pointer"
          style={{ left: art.x, top: art.y }}
          initial={{ opacity: 0.12 }}
          whileHover={{
            opacity: 1,
            scale: 1.3,
            filter: `drop-shadow(0 0 25px ${art.glow})`,
          }}
          animate={{
            y: [0, -20, 0],
            x: (mousePos.x - 0.5) * art.speed * 1000,
          }}
          transition={{
            y: { duration: art.dur, repeat: Infinity, ease: "easeInOut", delay: art.delay },
            x: { duration: 0.8, ease: "easeOut" },
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 },
            filter: { duration: 0.4 },
          }}
        >
          <div className="text-white/60 hover:text-white transition-colors duration-300">
            {art.icon}
          </div>
        </motion.div>
      ))}

      {/* 4. CINEMATIC TEXT REVEAL */}
      <motion.div
        variants={textContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto px-4"
      >
        <motion.div variants={textItem}>
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-5 py-2 text-sm font-medium text-white/60 mb-8">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            Admissions Open 2026-27
          </div>
        </motion.div>

        <motion.h1
          variants={textItem}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #93c5fd 50%, #818cf8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Empowering Ambitious Minds
        </motion.h1>

        <motion.p
          variants={textItem}
          className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto font-light leading-relaxed mb-10"
        >
          Shree Sigandooreswari Educational Trust — nurturing excellence,
          shaping futures, and building the next generation of innovators.
        </motion.p>

        <motion.div variants={textItem} className="flex flex-col sm:flex-row items-center gap-4">
          <MagneticButton href="/contact" variant="primary">
            Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
          <MagneticButton href="/academics" variant="secondary">
            Explore Academics
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
