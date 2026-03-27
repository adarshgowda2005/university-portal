"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const leaders = [
  {
    id: "l1",
    name: "Dr. Ananda Rao",
    title: "Founder Chairman",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop",
    credentials: "Ph.D. in Educational Leadership (Stanford)",
    experience: "30+ years in transforming pre-university education in Karnataka.",
  },
  {
    id: "l2",
    name: "Dr. Latha Krishnamurthy",
    title: "Principal",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
    credentials: "Ph.D. in Physics, Former VTU Syndicate Member",
    experience: "Pioneered the 'Smart Sciences' curriculum adopted across 50 districts.",
  },
  {
    id: "l3",
    name: "Prof. Vikram Shetty",
    title: "Head of Sciences",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=500&fit=crop",
    credentials: "M.Sc. Chemistry, 15x National Science Awardee",
    experience: "Author of 5 definitive textbooks used in the state PUC syllabus.",
  },
  {
    id: "l4",
    name: "Ms. Radhika Menon",
    title: "Director of Admissions",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop",
    credentials: "MBA (IIMB), Specialist in Student Counseling",
    experience: "Guided over 10,000 students to secure placements in premier global universities.",
  },
];

export function LeadershipSpotlight() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-32 px-4 relative max-w-7xl mx-auto">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-24 relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold text-indigo-400 mb-4">
          Leadership & Faculty
        </p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Architects of Tomorrow
        </h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto font-light">
          Guided by visionaries and taught by stalwarts, our institution relies on the unparalleled expertise of its people.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {leaders.map((leader) => {
          const isHovered = hoveredId === leader.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <motion.div
              key={leader.id}
              className="relative rounded-3xl overflow-hidden aspect-[3/4] cursor-pointer"
              onMouseEnter={() => setHoveredId(leader.id)}
              onMouseLeave={() => setHoveredId(null)}
              animate={{
                scale: isHovered ? 1.05 : 1,
                opacity: isDimmed ? 0.3 : 1,
                filter: isDimmed ? "blur(4px)" : "blur(0px)",
                zIndex: isHovered ? 20 : 1,
                border: isHovered ? "1px solid rgba(99,102,241,0.6)" : "1px solid rgba(255,255,255,0.1)",
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] ease-out"
                style={{ 
                  backgroundImage: `url(${leader.image})`,
                  transform: isHovered ? 'scale(1.1)' : 'scale(1)' 
                }} 
              />
              
              {/* Dark Gradient Overlay */}
              <div 
                className="absolute inset-0 transition-opacity duration-500"
                style={{ 
                  background: isHovered 
                    ? "linear-gradient(to top, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.4) 100%)" 
                    : "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)" 
                }} 
              />

              {/* Content Block */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-1">
                  {leader.name}
                </h3>
                <p className="text-indigo-300 font-medium text-sm mb-4">
                  {leader.title}
                </p>

                {/* Hidden Details (Revealed on Hover) */}
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    height: isHovered ? "auto" : 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-2 border-t border-white/20 flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-white/80 leading-relaxed">
                        {leader.credentials}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Award className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-white/80 leading-relaxed">
                        {leader.experience}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
