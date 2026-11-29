"use client";

import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { Logo } from "@/components/logo";

export function Navbar() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (v) => setNavScrolled(v > 80));
  }, [scrollY]);

  const navLinks = [
    { l: "Portfolio", h: "/#projects" },
    { l: "Our Story", h: "/#about" },
    { l: "Presence", h: "/#presence" },
    { l: "Contact", h: "/contact" },
  ];

  return (
    <nav
      id="navbar"
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-500"
      style={{
        background: navScrolled
          ? "rgba(253,251,247,0.94)"
          : "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 100%)",
        backdropFilter: navScrolled ? "blur(20px) saturate(1.6)" : "none",
        borderBottom: navScrolled ? "1px solid rgba(197,160,89,0.12)" : "none",
        boxShadow: navScrolled ? "0 2px 40px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-3.5 flex items-center justify-between">
        {/* Brand — icon only + single gradient text */}
        <Link href="/" className="flex items-center gap-3">
          <Logo
            variant="icon"
            className="h-11 md:h-12 w-auto object-contain drop-shadow-[0_1px_8px_rgba(253,251,247,0.18)]"
          />
          <div>
            <p
              className={`font-serif text-[15px] md:text-[16px] tracking-[0.2em] uppercase font-semibold leading-none bg-clip-text text-transparent transition-all ${
                navScrolled
                  ? "bg-gradient-to-r from-[#8E6923] via-[#C5A059] to-[#A8823D]"
                  : "bg-gradient-to-r from-[#F0E0BB] via-[#D4B472] to-[#C5A059]"
              }`}
            >
              {COMPANY.shortBrandTop}
            </p>
            <p
              className={`text-[8px] tracking-[0.42em] uppercase font-sans font-semibold mt-1 bg-clip-text text-transparent ${
                navScrolled
                  ? "bg-gradient-to-r from-[#A8823D] via-[#C5A059] to-[#8E6923]"
                  : "bg-gradient-to-r from-[#D4B472] via-[#F0E0BB] to-[#C5A059]"
              }`}
            >
              {COMPANY.shortBrandBottom}
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(({ l, h }) => (
            <Link
              key={l}
              href={h}
              className={`text-[11px] tracking-[0.18em] uppercase font-medium relative group transition-colors duration-300 ${
                navScrolled ? "text-charcoal hover:text-[#C5A059]" : "text-white/85 hover:text-white"
              }`}
            >
              {l}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C5A059] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <a
            href={COMPANY.contact.phoneHref}
            className={`hidden md:flex items-center gap-2 text-[11px] font-medium transition-colors ${
              navScrolled ? "text-charcoal hover:text-[#C5A059]" : "text-white/85 hover:text-white"
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            {COMPANY.contact.phoneDisplay}
          </a>
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 rounded-md"
            style={{ background: "linear-gradient(135deg,#C5A059,#D4B472)", color: "#1A1A1A" }}
          >
            Site Visit
          </Link>
          <button
            id="mobile-menu-btn"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className={`lg:hidden p-1.5 transition-colors ${navScrolled ? "text-ink" : "text-white"}`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden overflow-hidden bg-[#FDFBF7] border-t border-[#C5A059]/10"
          >
            <div className="px-5 py-6 flex flex-col gap-1">
              {navLinks.map(({ l, h }, i) => (
                <motion.div
                  key={l}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={h}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 border-b border-[#E8DDD0] text-sm font-medium text-[#3D3D3D] hover:text-[#C5A059] transition-colors"
                  >
                    {l} <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                  </Link>
                </motion.div>
              ))}
              <div className="pt-5 flex flex-col gap-3">
                <a
                  href={COMPANY.contact.phoneHref}
                  className="flex items-center gap-3 text-sm text-[#3D3D3D]"
                >
                  <Phone className="w-4 h-4 text-[#C5A059]" /> {COMPANY.contact.phoneDisplay}
                </a>
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-1 py-3.5 text-center text-[11px] font-bold tracking-[0.2em] uppercase btn-gold rounded-md"
                >
                  Book A Site Visit
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
