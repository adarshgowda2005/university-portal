"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    id: "01",
    title: "Digital Inquiry",
    description: "Start your story by filling out our simple online form.",
  },
  {
    id: "02",
    title: "Campus Immersive",
    description:
      "Visit our modern facilities and meet our expert faculty in person.",
  },
  {
    id: "03",
    title: "Counseling & Eligibility",
    description:
      "Personalized guidance to help you choose the right stream (PCMB/PCMC/CEBA).",
  },
  {
    id: "04",
    title: "Welcome to the Trust",
    description:
      "Complete enrollment and join a legacy of academic excellence.",
  },
];

function JourneyStep({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.3, 0.3, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.6, 1], [0.9, 0.9, 1]);
  const circleScale = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1, 1.2]);
  const glowOpacity = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-center gap-8 ${
        isLeft ? "flex-row" : "flex-row-reverse"
      }`}
    >
      {/* Content Card */}
      <motion.div
        style={{ opacity, scale }}
        className={`flex-1 ${isLeft ? "text-right" : "text-left"}`}
      >
        <div
          className={`inline-block max-w-sm p-6 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 transition-all duration-300 relative ${
            isLeft ? "ml-auto" : "mr-auto"
          }`}
        >
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              opacity: glowOpacity,
              boxShadow: "0 0 40px rgba(0, 122, 255, 0.25)",
              borderRadius: "16px",
            }}
          />
          <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
          <p className="text-sm text-white/60 font-light leading-relaxed">
            {step.description}
          </p>
        </div>
      </motion.div>

      {/* Center node — sits on the vertical line */}
      <div className="relative z-10 flex-shrink-0 flex flex-col items-center">
        <motion.div
          style={{ scale: circleScale }}
          className="relative w-16 h-16 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 flex items-center justify-center"
        >
          {/* Neon glow ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              opacity: glowOpacity,
              boxShadow: "0 0 24px 6px rgba(0,122,255,0.6)",
              borderRadius: "9999px",
            }}
          />
          <span
            className="text-sm font-bold tracking-widest"
            style={{ color: "#007AFF" }}
          >
            {step.id}
          </span>
        </motion.div>
      </div>

      {/* Spacer (mirror of content side) */}
      <div className="flex-1" />
    </div>
  );
}

export function AdmissionJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-32 px-4 bg-black relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#007AFF]/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Your Journey to{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #007AFF 0%, #00D4FF 100%)",
              }}
            >
              Excellence
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto font-light">
            Four simple steps stand between you and a future defined by
            achievement.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={containerRef} className="relative">
          {/* Background track line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/10" />

          {/* Animated fill line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 overflow-hidden">
            <motion.div
              className="w-full origin-top"
              style={{
                height: lineHeight,
                background:
                  "linear-gradient(180deg, #007AFF 0%, #00D4FF 100%)",
                boxShadow: "0 0 12px 2px rgba(0,122,255,0.6)",
              }}
            />
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-20 py-4">
            {steps.map((step, index) => (
              <JourneyStep key={step.id} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
