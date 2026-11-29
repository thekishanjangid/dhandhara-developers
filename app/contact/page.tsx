import type { Metadata } from "next";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { ContactForm } from "@/components/contact/contact-form";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { COMPANY, HOME_COPY, getWhatsAppUrl } from "@/lib/company";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: `Contact Us | ${COMPANY.brandName}`,
  description: `Connect with ${COMPANY.brandName} (${COMPANY.legalName}) at our Jaipur Head Office or Alwar Corporate Office.`,
};

export default function ContactPage() {
  return (
    <main className="relative w-full bg-ivory text-ink overflow-x-hidden font-sans">
      <Navbar />

      {/* Top Header Band */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-[#0F3524] text-white relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[150px] opacity-20"
          style={{ background: "radial-gradient(circle, #C5A059, transparent)" }}
        />
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 relative z-10 text-center">
          <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-4">
            {COMPANY.brandName} &bull; {COMPANY.legalName}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
            {HOME_COPY.contactPage.heading}
          </h1>
          <p className="font-serif text-xl md:text-2xl italic text-[#D4B472]">
            {HOME_COPY.contactPage.hindiSubheading}
          </p>
        </div>
      </section>

      {/* Contact Details + Validated Enquiry Form */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl rounded-md mb-16">
            {/* Left dark panel */}
            <div className="lg:col-span-5 bg-[#0F3524] p-8 md:p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-7">
                  <Logo
                    variant="icon"
                    className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(253,251,247,0.2)]"
                  />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl mb-1 bg-gradient-to-r from-[#F0E0BB] via-[#D4B472] to-[#C5A059] bg-clip-text text-transparent">
                  {COMPANY.brandName}
                </h2>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] mb-6">
                  {COMPANY.legalName}
                </p>

                <div className="flex flex-col gap-6">
                  <a href={COMPANY.contact.phoneHref} className="flex items-start gap-4 group">
                    <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                      <Phone className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059]" />
                    </div>
                    <div>
                      <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                        Phone
                      </p>
                      <p className="text-sm text-white/85 group-hover:text-white">
                        {COMPANY.contact.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={getWhatsAppUrl(
                      `Hello ${COMPANY.brandName}! I would like to enquire about your projects.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059]" />
                    </div>
                    <div>
                      <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                        WhatsApp
                      </p>
                      <p className="text-sm text-white/85 group-hover:text-white">
                        {COMPANY.contact.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a href={COMPANY.contact.emailHref} className="flex items-start gap-4 group">
                    <div className="w-9 h-9 border border-[#C5A059]/25 rounded-md flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/15 group-hover:border-[#C5A059]/50 transition-all">
                      <Mail className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059]" />
                    </div>
                    <div>
                      <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                        Email
                      </p>
                      <p className="text-sm text-white/85 group-hover:text-white break-all">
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
                      <InstagramIcon className="w-3.5 h-3.5 text-[#C5A059]/75 group-hover:text-[#C5A059]" />
                    </div>
                    <div>
                      <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">
                        Instagram
                      </p>
                      <p className="text-sm text-white/85 group-hover:text-white">
                        @dhan.dhara.developers_
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7 bg-white p-8 md:p-12">
              <h2 className="font-serif text-2xl md:text-3xl text-ink mb-2">
                Book A Site Visit or Send an Enquiry
              </h2>
              <p className="text-sm text-slate font-light mb-8">
                {COMPANY.supportingTagline}
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Office Locations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {COMPANY.offices.map((office) => (
              <div
                key={office.id}
                className="bg-white border border-[#F0E9DD] rounded-md p-8 md:p-10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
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

                <div>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex items-center gap-2 px-6 py-3 text-[10px]"
                  >
                    Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </main>
  );
}
