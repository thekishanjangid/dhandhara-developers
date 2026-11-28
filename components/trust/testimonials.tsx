"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import { COMPANY, HOME_COPY } from "@/lib/company";

const commitmentCards = [
  {
    icon: ShieldCheck,
    eyebrow: "Our Pledge",
    title: HOME_COPY.commitment.headline,
    text: HOME_COPY.commitment.hindiHeadline,
  },
  {
    icon: HeartHandshake,
    eyebrow: "Our Responsibility",
    title: "Respect & Right Guidance",
    text: HOME_COPY.commitment.hindiLines[0],
  },
  {
    icon: Sparkles,
    eyebrow: "Long-Term Bond",
    title: HOME_COPY.commitment.closing,
    text: HOME_COPY.commitment.hindiLines[1],
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-ivory border-t border-[#E8DDD0]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
            Our Commitment
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink">
            {HOME_COPY.commitment.headline}
            <br />
            <span className="italic text-[#C5A059] font-light">
              {HOME_COPY.commitment.hindiHeadline}
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7">
          {commitmentCards.map((card, i) => (
            <motion.div
              key={card.eyebrow}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-[#F0E9DD] rounded-md p-7 md:p-8 flex flex-col gap-5 hover:border-[#C5A059]/30 hover:shadow-lg transition-all duration-400"
            >
              <div className="w-10 h-10 rounded-full bg-[#F8F4ED] flex items-center justify-center">
                <card.icon className="w-5 h-5 text-[#C5A059]" />
              </div>
              <p className="font-serif text-2xl text-ink leading-snug">{card.title}</p>
              <p className="text-charcoal text-[14px] font-light leading-relaxed flex-1">
                {card.text}
              </p>
              <div className="pt-4 border-t border-[#F0E9DD]">
                <p className="text-[10px] text-[#C5A059] tracking-widest uppercase font-semibold">
                  {card.eyebrow} &mdash; {COMPANY.brandName}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
