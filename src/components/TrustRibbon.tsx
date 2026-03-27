"use client";

import { motion } from "framer-motion";

const accreditations = [
  "NAAC Grade A+ Accredited",
  "Affiliated with VTU",
  "Recognized by AICTE",
  "98% Placement Rate",
  "ISO 9001:2015 Certified",
  // Duplicating for seamless loop
  "NAAC Grade A+ Accredited",
  "Affiliated with VTU",
  "Recognized by AICTE",
  "98% Placement Rate",
  "ISO 9001:2015 Certified",
];

export function TrustRibbon() {
  return (
    <section className="relative w-full overflow-hidden border-y border-white/10 py-6 my-12"
      style={{
        background: "linear-gradient(90deg, rgba(30,27,75,0.4) 0%, rgba(15,23,42,0.4) 100%)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}>
      
      {/* Edge fade gradients */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Marquee Wrapper */}
      <motion.div
        className="flex gap-16 items-center w-max"
        animate={{ x: [0, "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30, // slow and elegant
        }}
      >
        {accreditations.map((text, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: (i % 5) * 0.1 }}
            className="flex items-center gap-4 flex-shrink-0"
          >
            {/* Metallic dot */}
            <div className="w-2 h-2 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.6)]" 
                 style={{ background: "linear-gradient(135deg, #FDE68A 0%, #D97706 100%)" }} />
            
            {/* Metallic Text styling */}
            <span className="text-sm md:text-base font-semibold tracking-wide uppercase"
                  style={{
                    background: "linear-gradient(135deg, #F3F4F6 0%, #9CA3AF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    letterSpacing: "0.15em",
                  }}>
              {text}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
