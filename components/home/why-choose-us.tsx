"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ShieldCheck,
  Users,
  Compass,
  Sparkles,
  Handshake,
  HeadphonesIcon,
} from "lucide-react";
import { HOME_COPY } from "@/lib/company";
import { projects } from "@/lib/data";

const icons = [ShieldCheck, Users, Compass, Sparkles, Handshake, HeadphonesIcon];

export function WhyChooseUs() {
  const showcaseImage = projects[4]?.images[7] || projects[4]?.coverImage;

  return (
    <section className="py-20 md:py-32 bg-[#F0E9DD]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
              Why Choose Us
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.6rem] text-ink mb-8 leading-tight">
              {HOME_COPY.whyChooseUs.heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {HOME_COPY.whyChooseUs.points.map((item, i) => {
                const Icon = icons[i];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-full bg-white flex items-center justify-center shadow-sm mt-0.5">
                      <Icon className="w-5 h-5 text-[#C5A059]" />
                    </div>
                    <div>
                      <h4 className="text-[14px] font-semibold text-ink mb-0.5">{item.title}</h4>
                      <p className="text-[13px] text-charcoal font-light leading-relaxed">
                        {item.hindi}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative"
          >
            <div className="img-zoom relative h-[400px] md:h-[540px] overflow-hidden shadow-2xl">
              <Image
                src={showcaseImage}
                alt="DHAN DHARA GROUP Township View"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-4 md:-left-8 glass-cream shadow-xl p-5 md:p-6 max-w-[230px]">
              <p className="font-serif text-3xl text-[#C5A059] font-medium leading-none">7+</p>
              <p className="text-[11px] font-semibold text-ink mt-2">Projects</p>
              <p className="text-[11px] text-slate mt-0.5">Jaipur &amp; Alwar, Rajasthan</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
