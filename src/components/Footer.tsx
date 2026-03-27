"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/* ─── Social Icons (inline SVG to avoid extra deps) ─── */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

/* ─── Back to Top button ─── */
function BackToTop() {
  const [visible, setVisible] = useState(false);
  const controls = useAnimationControls();

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;
      setVisible(nearBottom);
      if (nearBottom) {
        controls.start({
          y: [0, -12, 4, -6, 2, 0],
          transition: { duration: 0.7, ease: "easeOut" },
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [controls]);

  if (!visible) return null;

  return (
    <motion.button
      animate={controls}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-[#007AFF] flex items-center justify-center text-white shadow-[0_0_24px_rgba(0,122,255,0.6)] backdrop-blur-md"
      aria-label="Back to top"
    >
      <ArrowUp className="w-5 h-5" />
    </motion.button>
  );
}

/* ─── Main Footer ─── */
export function Footer() {
  return (
    <>
      <BackToTop />

      <footer className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* ── Column 1: Trust Info ── */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-lg font-bold text-white leading-tight">
                Shree Sigandooreswari
              </p>
              <p className="text-lg font-bold text-[#007AFF] leading-tight">
                Educational Trust
              </p>
              <p className="mt-3 text-sm text-white/50 font-light italic">
                Nurturing Excellence, Shaping Futures.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                { href: "#", icon: <LinkedInIcon />, label: "LinkedIn" },
                { href: "#", icon: <InstagramIcon />, label: "Instagram" },
                { href: "#", icon: <YouTubeIcon />, label: "YouTube" },
              ].map(({ href, icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, color: "#007AFF" }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#007AFF] hover:border-[#007AFF]/40 transition-colors"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Quick Links ── */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-3">
                Academic Streams
              </p>
              <ul className="space-y-2">
                {["PCMB", "PCMC", "CEBA"].map((s) => (
                  <li key={s}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-[#007AFF] transition-colors text-sm font-light"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-3">
                Resources
              </p>
              <ul className="space-y-2">
                {["Gallery", "Admissions", "Faculty"].map((r) => (
                  <li key={r}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-[#007AFF] transition-colors text-sm font-light"
                    >
                      {r}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Column 3: Contact Info ── */}
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-white/30 font-semibold">
              Find Us
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <p className="text-sm text-white/60 font-light">
                St. Jsx clg campus
              </p>
              <p className="text-sm text-white/60 font-light">
                karnatak India
              </p>
              <p className="text-sm text-white/60 font-light mt-2">
                info@institution.edu
              </p>
              <p className="text-sm text-white/60 font-light">
                +91 000000111
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-5 text-center text-xs text-white/20 font-light">
          © {new Date().getFullYear()} Shree Sigandooreswari Educational Trust.
          All rights reserved.
        </div>
      </footer>
    </>
  );
}
