"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Eye, Target } from "lucide-react";
import { COMPANY, HOME_COPY } from "@/lib/company";
import { projects } from "@/lib/data";

export function AboutPreview() {
  const mainImage = projects[0]?.images[1] || projects[0]?.coverImage;
  const insetImage = projects[4]?.images[8] || projects[4]?.coverImage;

  return (
    <section id="about" className="py-20 md:py-32 bg-ivory">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left image stack */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            {/* Main image */}
            <div className="img-zoom relative h-[420px] md:h-[540px] overflow-hidden shadow-2xl">
              <Image
                src={mainImage}
                alt={`${COMPANY.brandName} Township Overview`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Floating inset image */}
            <div className="img-zoom absolute -bottom-8 -right-4 md:-right-10 w-[45%] h-[200px] md:h-[240px] overflow-hidden shadow-2xl border-4 border-ivory">
              <Image
                src={insetImage}
                alt={`${COMPANY.brandName} Landscaped Community Park`}
                fill
                sizes="(max-width: 1024px) 45vw, 25vw"
                className="object-cover"
              />
            </div>
            {/* Gold badge */}
            <div className="absolute -top-4 -left-4 md:-left-8 bg-[#C5A059] text-[#1A1A1A] px-5 py-3 shadow-lg">
              <p className="font-serif text-2xl font-medium leading-none">7+</p>
              <p className="text-[9px] tracking-[0.25em] uppercase font-bold mt-0.5">Projects</p>
            </div>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-4">
              About {COMPANY.brandName}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink mb-6 leading-tight">
              Building Trust.
              <br />
              <span className="italic text-[#C5A059] font-light">Creating Legacies.</span>
            </h2>
            <div className="w-10 h-0.5 bg-[#C5A059] mb-7" />

            <p className="text-charcoal text-base font-medium leading-relaxed mb-4">
              {HOME_COPY.about.englishLead}
            </p>

            <div className="space-y-3 text-charcoal text-[15px] font-light leading-relaxed mb-7">
              {HOME_COPY.about.hindiParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Our Philosophy */}
            <div className="border-l-2 border-[#C5A059] pl-4 mb-8">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-semibold mb-1.5">
                Our Philosophy
              </p>
              <p className="font-serif text-xl text-ink italic leading-snug mb-1.5">
                &ldquo;{HOME_COPY.about.philosophyEnglish}&rdquo;
              </p>
              <p className="text-sm text-charcoal font-light">
                {HOME_COPY.about.philosophyHindi}
              </p>
            </div>

            {/* Our Core Values */}
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-semibold mb-4">
              Our Core Values
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
              {HOME_COPY.coreValues.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[13px] font-semibold text-ink">{item.title}</p>
                    <p className="text-[11px] text-slate mt-0.5">{item.hindi}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/#contact"
              className="btn-gold inline-flex items-center gap-2.5 px-8 py-3.5 text-[11px]"
            >
              Book A Site Visit <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Our Vision & Our Mission */}
        <div id="vision" className="mt-24 pt-16 border-t border-[#E8DDD0] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-cream border border-[#E8DDD0] rounded-md p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-sm mb-5">
                <Eye className="w-5 h-5 text-[#C5A059]" />
              </div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#C5A059] font-semibold mb-2">
                Our Vision
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-ink mb-5 leading-snug">
                Setting High Standards of Trust &amp; Excellence
              </h3>
              <p className="text-charcoal text-sm md:text-[15px] font-normal leading-relaxed mb-4">
                {HOME_COPY.vision.english}
              </p>
              <div className="space-y-3 text-charcoal text-sm font-light leading-relaxed">
                {HOME_COPY.vision.hindiLines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 bg-white border border-[#F0E9DD] rounded-md p-8 md:p-10 shadow-sm"
          >
            <div className="w-11 h-11 rounded-full bg-[#F8F4ED] flex items-center justify-center mb-5">
              <Target className="w-5 h-5 text-[#C5A059]" />
            </div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C5A059] font-semibold mb-2">
              Our Mission
            </p>
            <h3 className="font-serif text-2xl md:text-3xl text-ink mb-3 leading-snug">
              {HOME_COPY.mission.lead}
            </h3>
            <div className="w-10 h-0.5 bg-[#C5A059] mb-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HOME_COPY.mission.points.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-md bg-[#FDFBF7] border border-[#F0E9DD]"
                >
                  <span className="font-serif text-lg font-medium text-[#C5A059] leading-none mt-0.5 shrink-0">
                    0{index + 1}
                  </span>
                  <p className="text-[13px] text-charcoal leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
