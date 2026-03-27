"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FlipCardProps {
  title: string;
  frontSubtitle?: string;
  frontIcon?: ReactNode;
  frontAccentColor?: string;
  backContent: string[] | ReactNode;
}

/* Glowing diamond bullet icon */
function Diamond({ color = "#6366F1" }: { color?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className="flex-shrink-0 mt-1.5"
    >
      <path
        d="M6 0L11 6L6 12L1 6Z"
        fill={color}
        fillOpacity="0.6"
      />
      <path
        d="M6 1L10 6L6 11L2 6Z"
        stroke={color}
        strokeOpacity="0.8"
        strokeWidth="0.5"
        fill="none"
      />
    </svg>
  );
}

export function FlipCard({
  title,
  frontSubtitle,
  frontIcon,
  frontAccentColor = "#6366F1",
  backContent,
}: FlipCardProps) {
  // Build the RGB for dynamic glow shadow
  const glowShadow = `0 40px 80px ${frontAccentColor}66`;

  return (
    <motion.div
      initial={{ scale: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -25 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="h-full"
      style={{ willChange: "transform" }}
    >
      <div
        className="flip-card-container cursor-pointer h-full"
        style={{ minHeight: "400px" }}
      >
        <div className="flip-card-inner h-full" style={{ minHeight: "400px" }}>

          {/* ─── FRONT FACE ─── */}
          <div
            className="flip-card-front rounded-tl-[50px] rounded-tr-none rounded-br-[50px] rounded-bl-none overflow-hidden border border-white/10 flex flex-col items-center justify-center text-center p-10 transition-shadow duration-500"
            style={{
              backdropFilter: "blur(15px)",
              WebkitBackdropFilter: "blur(15px)",
              background: `linear-gradient(135deg, ${frontAccentColor}18 0%, rgba(0,0,0,0.5) 50%, ${frontAccentColor}10 100%)`,
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = glowShadow; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)"; }}
          >
            {/* Corner glows */}
            <div
              className="absolute -top-16 -left-16 w-36 h-36 rounded-full blur-3xl pointer-events-none"
              style={{ background: `${frontAccentColor}15` }}
            />
            <div
              className="absolute -bottom-16 -right-16 w-36 h-36 rounded-full blur-3xl pointer-events-none"
              style={{ background: `${frontAccentColor}10` }}
            />

            {/* Top accent line */}
            <div
              className="absolute top-0 left-0 w-full h-[2px]"
              style={{
                background: `linear-gradient(90deg, ${frontAccentColor}, transparent 70%)`,
              }}
            />

            {/* Icon */}
            {frontIcon && (
              <div
                className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6"
                style={{ color: frontAccentColor }}
              >
                {frontIcon}
              </div>
            )}

            {/* Gradient Title */}
            <h2
              className="text-2xl md:text-3xl font-bold tracking-tight mb-3"
              style={{
                background: `linear-gradient(135deg, #ffffff, ${frontAccentColor}90)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {title}
            </h2>

            {/* Subtitle */}
            {frontSubtitle && (
              <p
                className="text-sm font-light italic max-w-[85%]"
                style={{ color: `${frontAccentColor}80`, letterSpacing: "0.02em" }}
              >
                {frontSubtitle}
              </p>
            )}

            {/* Floating hint */}
            <motion.p
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-white/20 text-[10px] uppercase tracking-[0.25em] mt-auto pt-6"
            >
              Hover to explore →
            </motion.p>

            {/* Bottom accent line */}
            <div
              className="absolute bottom-0 right-0 w-full h-[2px]"
              style={{
                background: `linear-gradient(90deg, transparent 30%, ${frontAccentColor})`,
              }}
            />
          </div>

          {/* ─── BACK FACE ─── */}
          <div
            className="flip-card-back rounded-tl-[50px] rounded-tr-none rounded-br-[50px] rounded-bl-none overflow-hidden border border-white/10 flex flex-col justify-center p-10"
            style={{
              backdropFilter: "blur(15px)",
              WebkitBackdropFilter: "blur(15px)",
              background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(15,15,15,0.85))",
            }}
          >
            <div
              className="absolute -top-16 -right-16 w-36 h-36 rounded-full blur-3xl pointer-events-none"
              style={{ background: `${frontAccentColor}08` }}
            />

            {/* Gradient Title */}
            <h3
              className="text-xl font-bold mb-5 tracking-tight"
              style={{
                background: `linear-gradient(135deg, #ffffff, ${frontAccentColor}90)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {title}
            </h3>

            {/* Content */}
            {Array.isArray(backContent) ? (
              <ul className="flex flex-col gap-3">
                {(backContent as string[]).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3"
                    style={{ lineHeight: 1.6, letterSpacing: "0.02em" }}
                  >
                    <Diamond color={frontAccentColor} />
                    <span className="text-sm text-gray-100 font-light">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              backContent
            )}

            <motion.p
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-white/20 text-[10px] uppercase tracking-[0.25em] mt-auto pt-4 text-center"
            >
              ← Flip back
            </motion.p>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
