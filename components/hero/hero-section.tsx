"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ChevronDown } from "lucide-react";
import { heroSlides } from "@/lib/data";

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, -100]);

  /* Auto-rotate hero */
  useEffect(() => {
    const id = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setActiveSlide((p) => (p + 1) % heroSlides.length);
        setTransitioning(false);
      }, 600);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  const goToSlide = useCallback(
    (i: number) => {
      if (i === activeSlide) return;
      setTransitioning(true);
      setTimeout(() => {
        setActiveSlide(i);
        setTransitioning(false);
      }, 500);
    },
    [activeSlide]
  );

  const slide = heroSlides[activeSlide];

  return (
    <section className="relative w-full h-screen min-h-[660px] overflow-hidden">
      {/* Sliding background images */}
      <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: transitioning ? 1.06 : 1.0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.badge}
              fill
              priority
              sizes="100vw"
              className="object-cover scale-[1.04]"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Cinematic overlays — warm, not dark */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to right, rgba(15,10,5,0.78) 0%, rgba(10,6,3,0.5) 58%, rgba(10,6,3,0.22) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(10,7,3,0.85) 0%, rgba(10,7,3,0.34) 48%, transparent 72%)",
        }}
      />
      {/* Warm gold ambient glow at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 z-10"
        style={{ background: "linear-gradient(to top, rgba(197,160,89,0.06), transparent)" }}
      />

      {/* Hero Content */}
      <div className="relative z-20 h-full max-w-[1360px] mx-auto px-5 md:px-10 flex flex-col justify-end pb-16 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${activeSlide}`}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="inline-flex items-center gap-2.5 mb-5"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="text-[10px] tracking-[0.35em] uppercase font-sans font-semibold text-[#C5A059]">
                {slide.badge}
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-serif text-[2.35rem] sm:text-[3.1rem] md:text-[4rem] lg:text-[4.75rem] text-white leading-[1.08] mb-4">
              {slide.headline.split("\n").map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24, clipPath: "inset(100% 0 0 0)" }}
                  animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
                  transition={{ delay: 0.18 + i * 0.14, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className={`block ${
                    slide.accent === line ? "italic font-light text-[#D4B472]" : "font-medium"
                  }`}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            {/* Supporting Headline & Hindi Message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-serif text-lg md:text-xl text-[#F0E0BB] italic mb-2"
            >
              {slide.sub} &mdash; {slide.hindi}
            </motion.p>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.52, duration: 0.9 }}
              className="text-white/75 text-xs sm:text-sm md:text-[15px] font-light leading-relaxed max-w-xl mb-7"
            >
              {slide.desc}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68, duration: 0.7 }}
              className="flex flex-col gap-3"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/#projects"
                  className="btn-gold inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] rounded-md"
                >
                  Explore Our Projects <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase border border-white/30 text-white hover:border-[#C5A059]/60 hover:text-[#D4B472] transition-all backdrop-blur-sm rounded-md"
                >
                  Book A Site Visit
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-1 text-[11px] tracking-[0.18em] uppercase text-white/75">
                <Link
                  href="/#about"
                  className="hover:text-[#D4B472] transition-colors border-b border-white/25 hover:border-[#D4B472] pb-0.5"
                >
                  About Our Company
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-[#D4B472] transition-colors border-b border-white/25 hover:border-[#D4B472] pb-0.5"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slide dots */}
        <div className="absolute right-5 md:right-10 bottom-1/3 flex flex-col items-center gap-2.5">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              id={`hero-dot-${i}`}
              aria-label={`Slide ${i + 1}`}
              onClick={() => goToSlide(i)}
              className="transition-all duration-500 cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  i === activeSlide ? "w-1.5 h-9 bg-[#C5A059]" : "w-1 h-2.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Counter */}
        <div className="absolute right-5 md:right-10 bottom-7 text-[9px] tracking-[0.3em] text-white/35 font-sans select-none">
          0{activeSlide + 1} / 0{heroSlides.length}
        </div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 -translate-x-1/2 bottom-7 hidden sm:flex flex-col items-center gap-1.5 opacity-40"
        >
          <span className="text-[8px] tracking-[0.4em] uppercase text-white">Scroll</span>
          <ChevronDown className="w-3.5 h-3.5 text-white" />
        </motion.div>
      </div>
    </section>
  );
}
