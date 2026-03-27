"use client";

import { FadeIn } from "@/components/Animation/FadeIn";
import { FlipCard } from "@/components/FlipCard";
import { Microscope, Cpu, BarChart3 } from "lucide-react";

const streams = [
  {
    id: "pcmb",
    title: "PCMB",
    subtitle: "Physics · Chemistry · Mathematics · Biology",
    icon: <Microscope className="w-8 h-8" />,
    accentColor: "#00D4FF",
    backContent: [
      "For aspiring medical professionals and scientists",
      "Advanced Biology & Human Anatomy labs",
      "Dedicated NEET preparation coaching",
      "Research methodology workshops",
      "Strong foundation in life sciences & analytical thinking",
    ],
  },
  {
    id: "pcmc",
    title: "PCMC",
    subtitle: "Physics · Chemistry · Mathematics · Computer Science",
    icon: <Cpu className="w-8 h-8" />,
    accentColor: "#007AFF",
    backContent: [
      "Geared towards future engineers and tech innovators",
      "Modern CS lab with industry-grade hardware",
      "JEE Main & Advanced focused training",
      "Competitive programming bootcamps",
      "Logical reasoning, algorithms, and digital principles",
    ],
  },
  {
    id: "ceba",
    title: "CEBA",
    subtitle: "Commerce · Economics · Business Studies · Accountancy",
    icon: <BarChart3 className="w-8 h-8" />,
    accentColor: "#EAFC69",
    backContent: [
      "The pathway for future entrepreneurs and finance pros",
      "CA/CMA foundation integrated modules",
      "Live stock market simulation lab",
      "Entrepreneurship incubation cell",
      "Master commerce and economic strategy",
    ],
  },
];

const highlights = [
  "State-of-the-art laboratories for Physics, Chemistry & Biology",
  "Dedicated Computer Science lab with modern workstations",
  "Expert faculty with 10+ years of teaching experience",
  "Regular mock tests and board-exam oriented coaching",
  "Career counseling sessions and university placement support",
  "Competitions, seminars, and inter-college academic events",
];

export default function AcademicsPage() {
  return (
    <div className="pt-16 pb-20 px-4" style={{ background: "transparent" }}>
      {/* Hero Header */}
      <div className="pt-12 pb-16 text-center max-w-4xl mx-auto">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.3em] text-[#007AFF] font-semibold mb-4">
            Academics
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Our Academic{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#00D4FF]">
              Streams
            </span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto font-light">
            Engineered for Excellence. Three specialized programs designed by
            industry experts and seasoned educators to give you the strongest
            possible foundation.
          </p>
        </FadeIn>
      </div>

      {/* Stream Cards — FlipCard Bento Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {streams.map((stream, i) => (
          <FadeIn key={stream.id} delay={i * 0.1}>
            <FlipCard
              title={stream.title}
              frontSubtitle={stream.subtitle}
              frontIcon={stream.icon}
              frontAccentColor={stream.accentColor}
              backContent={stream.backContent}
            />
          </FadeIn>
        ))}
      </div>

      {/* Highlights Flip Card */}
      <div className="max-w-[800px] mx-auto mb-16">
        <FadeIn>
          <FlipCard
            title="Why Our Program Stands Out"
            frontSubtitle="Beyond the classroom — an ecosystem built for ambitious minds."
            backContent={highlights}
          />
        </FadeIn>
      </div>
    </div>
  );
}
