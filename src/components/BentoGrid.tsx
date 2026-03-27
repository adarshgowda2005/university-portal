"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Target, TrendingUp, Users, Award, Zap } from "lucide-react";

const panels = [
  {
    id: "about",
    icon: <BookOpen className="w-6 h-6" />,
    title: "About the Trust",
    description:
      "Shree Sigandooreswari Educational Trust was established with a singular vision: to make world-class education accessible. Our commitment to holistic development has shaped thousands of futures across Karnataka.",
    span: "md:col-span-2 md:row-span-2",
    color: "#6366F1",
  },
  {
    id: "vision",
    icon: <Target className="w-6 h-6" />,
    title: "Our Vision",
    description:
      "To be the premier institution that transforms ambitious young minds into confident leaders, innovators, and responsible citizens of tomorrow.",
    span: "md:col-span-1 md:row-span-1",
    color: "#06B6D4",
  },
  {
    id: "students",
    icon: <Users className="w-6 h-6" />,
    title: "2,500+",
    description: "Students graduated with distinction placements in top universities across India and abroad.",
    span: "md:col-span-1 md:row-span-1",
    color: "#A78BFA",
  },
  {
    id: "growth",
    icon: <TrendingUp className="w-6 h-6" />,
    title: "98% Pass Rate",
    description:
      "Consistently among the top-performing PUC institutions in the state with record-breaking board exam results every year.",
    span: "md:col-span-1 md:row-span-1",
    color: "#34D399",
  },
  {
    id: "awards",
    icon: <Award className="w-6 h-6" />,
    title: "Excellence Awards",
    description:
      "Recognized by the State Education Board for outstanding academic achievement, infrastructure, and faculty development programs.",
    span: "md:col-span-1 md:row-span-1",
    color: "#F59E0B",
  },
  {
    id: "mission",
    icon: <Zap className="w-6 h-6" />,
    title: "Our Mission",
    description:
      "To foster critical thinking, creativity, and character through innovative teaching methodologies, modern infrastructure, and a culture that celebrates every student's unique potential.",
    span: "md:col-span-2 md:row-span-1",
    color: "#EC4899",
  },
];

export function BentoGrid() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-indigo-400 font-semibold mb-4">
            Who We Are
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            style={{
              background: "linear-gradient(135deg, #ffffff, #93c5fd)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Built for Brilliance
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {panels.map((panel) => {
            const isHovered = hoveredId === panel.id;
            const isDimmed = hoveredId !== null && !isHovered;

            return (
              <motion.div
                key={panel.id}
                className={`relative overflow-hidden rounded-3xl border border-white/10 p-8 cursor-pointer group ${panel.span}`}
                style={{
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  background: "rgba(255,255,255,0.03)",
                }}
                animate={{
                  opacity: isDimmed ? 0.4 : 1,
                  scale: isHovered ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onMouseEnter={() => setHoveredId(panel.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                  animate={{
                    boxShadow: isHovered
                      ? `inset 0 0 60px ${panel.color}15, 0 0 40px ${panel.color}20`
                      : "inset 0 0 0px transparent, 0 0 0px transparent",
                  }}
                  transition={{ duration: 0.4 }}
                />

                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 w-full h-[1px] opacity-40"
                  style={{ background: `linear-gradient(90deg, ${panel.color}, transparent 60%)` }}
                />

                {/* Icon */}
                <motion.div
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4"
                  style={{ color: panel.color }}
                  animate={{ scale: isHovered ? 1.15 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {panel.icon}
                </motion.div>

                {/* Title — slides up on hover */}
                <motion.h3
                  className="text-xl font-bold text-white tracking-tight"
                  animate={{ y: isHovered ? -4 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {panel.title}
                </motion.h3>

                {/* Description — reveals on hover */}
                <motion.p
                  className="text-sm text-white/50 font-light leading-relaxed mt-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    y: isHovered ? 0 : 10,
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  {panel.description}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
