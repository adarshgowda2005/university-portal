"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const milestones = [
  {
    year: "1995",
    title: "Trust Foundation",
    description: "The visionary founders established the Shree Sigandooreswari Educational Trust with a pledge to make high-quality pre-university education accessible.",
  },
  {
    year: "2002",
    title: "State Board Recognition",
    description: "Officially recognized by the Karnataka Pre-University Education Board, opening doors for the first batch of 500 science and commerce scholars.",
  },
  {
    year: "2010",
    title: "New Campus Wing",
    description: "Inauguration of the state-of-the-art Science block, featuring dedicated laboratories for Physics, Chemistry, and Biology, equipped to international standards.",
  },
  {
    year: "2018",
    title: "Excellence Awards",
    description: "Ranked among the top 10 PUC colleges in the district, achieving a record-breaking 98% pass rate with over 150 distinctions.",
  },
  {
    year: "2024",
    title: "Digital Transformation",
    description: "Complete overhaul of the campus infrastructure, integrating Smart Classrooms and AI-assisted learning hubs for all academic streams.",
  },
];

export function InteractiveTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress relative to this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Smooth out the line drawing effect
  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const lineHeight = useTransform(springProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-4 relative max-w-4xl mx-auto">
      
      {/* Section Header */}
      <div className="text-center mb-24 relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold text-indigo-400 mb-4">
          Journey of Excellence
        </p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Our Historic Milestones
        </h2>
      </div>

      <div className="relative">
        {/* Background Track (The dim line) */}
        <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10" />

        {/* The Glowing Foreground Line (Scroll-driven) */}
        <motion.div
          className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 w-[2px] shadow-[0_0_15px_rgba(99,102,241,0.8)]"
          style={{ 
            background: "linear-gradient(180deg, #6366F1 0%, #06B6D4 100%)",
            height: lineHeight
          }}
        />

        {/* Milestone Nodes */}
        <div className="flex flex-col gap-20">
          {milestones.map((milestone, i) => {
            const isEven = i % 2 === 0;

            return (
              <TimelineNode 
                key={milestone.year} 
                milestone={milestone} 
                isEven={isEven} 
                index={i} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TimelineNode({ 
  milestone, 
  isEven, 
  index 
}: { 
  milestone: typeof milestones[0]; 
  isEven: boolean; 
  index: number 
}) {
  return (
    <div className={`relative flex items-center w-full ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
      
      {/* Glowing Dot on the line */}
      <motion.div 
        className="absolute left-[16px] md:left-1/2 -ml-[4px] w-[10px] h-[10px] rounded-full bg-indigo-400 z-10 shadow-[0_0_20px_rgba(99,102,241,1)]"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ margin: "-20% 0px", once: true }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* The Content Card */}
      <motion.div 
        className={`ml-16 md:ml-0 md:w-[45%] ${isEven ? 'md:pr-12' : 'md:pl-12'}`}
        // The card springs in slightly after the dot
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ margin: "-20% 0px", once: true }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
      >
        <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 relative group hover:bg-white/10 transition-colors duration-500">
          
          {/* Connector Line (Desktop only) */}
          <div className={`hidden md:block absolute top-[28px] w-12 h-[2px] bg-gradient-to-r from-indigo-500/50 to-transparent ${isEven ? '-right-12 rotate-180' : '-left-12'}`} />

          <span className="text-sm font-bold tracking-[0.2em] text-cyan-400 mb-2 block">
            {milestone.year}
          </span>
          <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-indigo-300 transition-colors">
            {milestone.title}
          </h3>
          <p className="text-white/60 font-light leading-relaxed">
            {milestone.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
