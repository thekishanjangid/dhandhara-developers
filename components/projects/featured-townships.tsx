"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { projects } from "@/lib/data";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";

export function FeaturedTownships() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-ivory">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
              Our Portfolio
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink leading-tight">
              Featured Projects
              <br />
              <span className="italic text-[#C5A059] font-light">{COMPANY.brandName}</span>
            </h2>
          </motion.div>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#C5A059] border-b border-[#C5A059]/40 pb-1 hover:border-[#C5A059] transition-colors"
          >
            Book A Site Visit <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 2) * 0.1, duration: 0.7 }}
              className="group bg-white rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 border border-[#F0E9DD]"
            >
              {/* Image */}
              <Link href={`/projects/${p.slug}`} className="block img-zoom relative h-[260px] md:h-[300px] overflow-hidden">
                <Image
                  src={p.coverImage}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 via-transparent to-transparent" />
                {/* Badge */}
                <div className="absolute top-4 left-4 px-3 py-1.5 text-[9px] font-bold tracking-[0.2em] uppercase bg-[#C5A059] text-[#1A1A1A]">
                  {COMPANY.brandName}
                </div>
                {/* Photo count pill */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Images className="w-3 h-3 text-[#C5A059]" />
                  <span className="text-[10px] font-semibold text-ink tracking-wide">
                    {p.images.length} Photos
                  </span>
                </div>
              </Link>

              {/* Info */}
              <div className="p-6 md:p-8">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-semibold mb-2">
                  {p.location ?? p.type}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-ink mb-2 group-hover:text-[#C5A059] transition-colors duration-400">
                  <Link href={`/projects/${p.slug}`}>{p.name}</Link>
                </h3>
                <p className="text-[13px] text-slate font-light mb-6">
                  {p.overview ??
                    `Explore the architectural gallery for ${p.name} and connect with our team for site visit & availability details.`}
                </p>

                <div className="flex gap-3">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="flex-1 py-3 text-[10px] font-bold tracking-[0.2em] uppercase btn-gold text-center"
                  >
                    View Details
                  </Link>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${COMPANY.brandName}! I would like to enquire about ${p.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 border border-[#E8DDD0] text-[10px] font-semibold tracking-[0.2em] uppercase text-charcoal hover:border-[#C5A059] hover:text-[#C5A059] transition-colors rounded-md"
                  >
                    Enquire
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
