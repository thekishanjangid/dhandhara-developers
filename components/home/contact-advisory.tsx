"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { COMPANY, HOME_COPY, getWhatsAppUrl } from "@/lib/company";
import { Logo } from "@/components/logo";
import { ContactForm } from "@/components/contact/contact-form";

export function ContactAdvisory() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-cream">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
            Get In Touch
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink mb-3">
            {HOME_COPY.contactPage.heading}
          </h2>
          <p className="text-charcoal font-light text-sm md:text-base">
            {HOME_COPY.contactPage.hindiSubheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl rounded-md">
          {/* Left dark panel */}
          <div className="lg:col-span-5 bg-[#0F3524] p-8 md:p-12 text-white relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[120px] opacity-15"
              style={{ background: "radial-gradient(circle, #C5A059, transparent)" }}
            />
            <div className="relative z-10">
              <div className="mb-7">
                <Logo
                  variant="icon"
                  className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(253,251,247,0.2)]"
                />
              </div>
              <h3 className="font-serif text-2xl md:text-3xl mb-1 bg-gradient-to-r from-[#F0E0BB] via-[#D4B472] to-[#C5A059] bg-clip-text text-transparent">
                {COMPANY.brandName}
              </h3>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] mb-4">
                {COMPANY.legalName}
              </p>
              <p className="text-white/65 text-sm font-light leading-relaxed mb-8">
                {COMPANY.supportingTagline} Connect with our team in Jaipur or Alwar for transparent guidance and site visits.
              </p>

              <div className="flex flex-col gap-5">
                <a href={COMPANY.contact.phoneHref} className="flex items-start gap-4 group">
                  <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                    <Phone className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059] transition-colors" />
                  </div>
                  <div>
                    <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                      Phone
                    </p>
                    <p className="text-sm text-white/85 group-hover:text-white transition-colors">
                      {COMPANY.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl(
                    `Hello ${COMPANY.brandName}! I am interested in knowing more about your projects.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059] transition-colors" />
                  </div>
                  <div>
                    <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                      WhatsApp
                    </p>
                    <p className="text-sm text-white/85 group-hover:text-white transition-colors">
                      {COMPANY.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a href={COMPANY.contact.emailHref} className="flex items-start gap-4 group">
                  <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                    <Mail className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059] transition-colors" />
                  </div>
                  <div>
                    <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                      Email
                    </p>
                    <p className="text-sm text-white/85 group-hover:text-white transition-colors break-all">
                      {COMPANY.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                    <InstagramIcon className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059] transition-colors" />
                  </div>
                  <div>
                    <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                      Instagram
                    </p>
                    <p className="text-sm text-white/85 group-hover:text-white transition-colors">
                      @dhan.dhara.developers_
                    </p>
                  </div>
                </a>

                {COMPANY.offices.map((office) => (
                  <a
                    key={office.id}
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059] transition-colors" />
                    </div>
                    <div>
                      <p className="text-[9px] text-[#C5A059] uppercase tracking-[0.2em] mb-0.5 flex items-center gap-1">
                        {office.title} <ExternalLink className="w-2.5 h-2.5" />
                      </p>
                      <p className="text-xs text-white/75 group-hover:text-white transition-colors leading-relaxed">
                        {office.shortAddress}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
