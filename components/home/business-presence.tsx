"use client";

import { motion } from "framer-motion";
import { MapPin, ExternalLink, Phone, Mail } from "lucide-react";
import { COMPANY } from "@/lib/company";

export function BusinessPresence() {
  return (
    <section id="presence" className="py-20 md:py-28 bg-ivory border-t border-[#E8DDD0]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
            Our Business Presence
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink">
            Offices in Jaipur &amp;{" "}
            <span className="italic text-[#C5A059] font-light">Alwar</span>
          </h2>
          <p className="text-charcoal font-light text-sm md:text-base max-w-xl mx-auto mt-4">
            Visit our Jaipur Head Office or Alwar Corporate Office for personalized guidance and project information.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {COMPANY.offices.map((office, i) => (
            <motion.div
              key={office.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-[#F0E9DD] rounded-md p-8 md:p-10 shadow-sm hover:border-[#C5A059]/40 hover:shadow-lg transition-all duration-400 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-full bg-[#F8F4ED] flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F8F4ED] border border-[#E8DDD0] text-[9px] font-bold tracking-[0.2em] uppercase text-[#C5A059]">
                    {office.badge}
                  </span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl text-ink mb-3">
                  {office.title}
                </h3>

                <address className="not-italic text-charcoal text-sm md:text-[15px] font-light leading-relaxed mb-6">
                  {office.addressLines.map((line, idx) => (
                    <span key={idx} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="pt-5 border-t border-[#F0E9DD] flex flex-wrap items-center justify-between gap-4">
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex items-center gap-2 px-6 py-3 text-[10px]"
                >
                  Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <div className="flex items-center gap-4 text-xs text-slate">
                  <a
                    href={COMPANY.contact.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#C5A059] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                    {COMPANY.contact.phoneDisplay}
                  </a>
                  <a
                    href={COMPANY.contact.emailHref}
                    aria-label="Email"
                    className="inline-flex items-center gap-1.5 hover:text-[#C5A059] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
