import Link from "next/link";
import { MapPin, Phone, Mail, ShieldCheck, ExternalLink } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";
import { projects } from "@/lib/data";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="bg-[#0F1A14] text-white pt-20 pb-8 px-5 md:px-10">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/8">
          <div className="md:col-span-12 lg:col-span-4 pr-0 lg:pr-8">
            <Link href="/" className="inline-flex items-center gap-3.5 mb-6">
              <Logo className="h-12 w-auto object-contain" onDark />
              <div>
                <p className="font-serif text-lg tracking-[0.2em] uppercase text-white">
                  {COMPANY.shortBrandTop}
                </p>
                <p className="text-[8px] tracking-[0.4em] text-[#C5A059] uppercase mt-0.5">
                  {COMPANY.shortBrandBottom}
                </p>
              </div>
            </Link>
            <p className="text-white/50 text-sm font-light leading-relaxed mb-3 max-w-sm">
              {COMPANY.brandName} ({COMPANY.legalName}) — {COMPANY.supportingTagline}
            </p>
            <p className="text-white/40 text-xs font-light leading-relaxed mb-8 max-w-sm">
              {COMPANY.hindiMessage}
            </p>
            <div className="inline-flex items-center gap-3 border border-[#C5A059]/20 rounded-md px-5 py-3 hover:border-[#C5A059]/40 transition-colors">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <div>
                <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#C5A059]">
                  {COMPANY.brandName}
                </p>
                <p className="text-[9px] text-white/45 mt-0.5">{COMPANY.tagline}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#C5A059]/70 mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-4">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/#about" },
                { label: "Our Vision & Mission", href: "/#vision" },
                { label: "Business Presence", href: "/#presence" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/45 font-light hover:text-[#C5A059] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#C5A059]/70 mb-6">
              Projects
            </h4>
            <ul className="flex flex-col gap-4">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-sm text-white/45 font-light hover:text-[#C5A059] transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#C5A059]/70 mb-6">
              Connect
            </h4>
            <ul className="flex flex-col gap-5">
              {COMPANY.offices.map((office) => (
                <li key={office.id} className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C5A059]/60 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C5A059] mb-1">
                      {office.title}
                    </p>
                    <a
                      href={office.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/45 font-light leading-relaxed hover:text-[#C5A059] transition-colors inline-flex items-start gap-1.5"
                    >
                      <span>{office.addressLines.join(" ")}</span>
                      <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 opacity-60" />
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5A059]/60 shrink-0" />
                <a
                  href={COMPANY.contact.phoneHref}
                  className="text-sm text-white/45 hover:text-[#C5A059] transition-colors"
                >
                  {COMPANY.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C5A059]/60 shrink-0" />
                <a
                  href={COMPANY.contact.emailHref}
                  className="text-sm text-white/45 hover:text-[#C5A059] transition-colors break-all"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-4 pt-4 mt-2 border-t border-white/10">
                <a
                  href={COMPANY.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#C5A059] hover:text-white text-white/50 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hello DHAN DHARA GROUP! I would like to enquire about your projects."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#25D366] hover:text-white text-white/50 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-[9px] tracking-[0.2em] uppercase text-white/30">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.legalName}. All Rights Reserved.
          </p>
          <p>
            {COMPANY.brandName} &mdash; {COMPANY.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
