"use client";

import { motion } from "framer-motion";
import { Building2, Users, Clock, Award, HeartHandshake } from "lucide-react";
import { HOME_COPY } from "@/lib/company";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const companyIcons = [Building2, Users, Clock];
const leadershipIcons = [Award, HeartHandshake];

export function StatsCounter() {
  return (
    <section className="py-16 md:py-24 bg-[#F0E9DD]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Company At A Glance */}
        <div className="text-center mb-10">
          <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-2">
            Company At A Glance
          </p>
          <h2 className="font-serif text-2xl md:text-3xl text-ink">
            DHAN DHARA GROUP Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {HOME_COPY.companyAtAGlance.companyMetrics.map((s, i) => {
            const Icon = companyIcons[i];
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sm mb-4 mx-auto">
                  <Icon className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div className="font-serif text-4xl md:text-5xl text-ink font-medium leading-none">
                  <AnimatedCounter to={s.value} suffix={s.suffix} />
                </div>
                <p className="text-[13px] text-ink font-semibold mt-2.5 tracking-wide">{s.label}</p>
                <p className="text-[11px] text-slate mt-0.5">{s.note}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Clearly Separated Individual / Leadership Experience */}
        <div className="mt-14 pt-12 border-t border-[#C5A059]/25">
          <p className="text-center text-[10px] tracking-[0.35em] text-slate uppercase font-sans font-semibold mb-8">
            Founders &amp; Advisory Track Record (Individual Professional Experience)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 max-w-2xl mx-auto">
            {HOME_COPY.companyAtAGlance.leadershipExperience.map((s, i) => {
              const Icon = leadershipIcons[i];
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sm mb-4 mx-auto">
                    <Icon className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <div className="font-serif text-4xl md:text-5xl text-ink font-medium leading-none">
                    <AnimatedCounter to={s.value} suffix={s.suffix} />
                  </div>
                  <p className="text-[13px] text-ink font-semibold mt-2.5 tracking-wide">{s.label}</p>
                  <p className="text-[11px] text-slate mt-0.5">{s.note}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
