"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-[999] w-[calc(100%-2rem)] md:w-auto">
      <nav className="bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between md:justify-center gap-4 lg:gap-8 shadow-2xl min-w-full md:min-w-0">
        
        {/* Logo */}
        <Link href="/" className="text-sm font-bold text-white tracking-widest shrink-0 relative z-10 px-2">
          SSET
        </Link>

        {/* Desktop Links */}
        <div 
          className="hidden md:flex items-center gap-1 relative"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {links.map((link) => {
            const isActive = pathname === link.href;
            const isHovered = hoveredLink === link.href;
            const isHighlighted = hoveredLink ? isHovered : isActive;

            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.href)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 z-10 ${
                  isHighlighted ? "text-white" : "text-white/60"
                }`}
              >
                {isHighlighted && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-indigo-500/20 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <Link
            href="/contact"
            className="px-4 py-1.5 text-xs font-semibold text-white border border-white/20 rounded-full"
          >
            Apply
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white/70 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="md:hidden mt-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-4 flex flex-col gap-2 shadow-2xl"
        >
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium py-3 px-6 rounded-xl transition-colors ${
                  isActive
                    ? "text-white bg-indigo-500/20"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </motion.div>
      )}
    </header>
  );
}
