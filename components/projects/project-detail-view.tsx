"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  X,
  Images,
  CheckCircle2,
} from "lucide-react";
import { ProjectItem, projects } from "@/lib/data";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ContactForm } from "@/components/contact/contact-form";
import { Logo } from "@/components/logo";

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + project.images.length) % project.images.length
    );
  }, [project.images.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % project.images.length));
  }, [project.images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const otherProjects = projects.filter((p) => p.slug !== project.slug);

  const optionalDetailSections = [
    { title: "Connectivity Information", items: project.connectivity },
    { title: "Nearby Facilities", items: project.nearbyFacilities },
    { title: "Development Details", items: project.developmentDetails },
    { title: "Plot Layout & Sizes", items: project.plotLayoutAndSizes },
    { title: "Approvals & Legal Information", items: project.approvalsAndLegal },
  ].filter((sec) => sec.items && sec.items.length > 0);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full min-h-[68vh] flex items-end pt-28 pb-16 md:pb-24 overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,7,3,0.9) 0%, rgba(10,7,3,0.48) 52%, rgba(10,7,3,0.4) 100%)",
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 md:px-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-white/80 hover:text-[#D4B472] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 text-[9px] font-bold tracking-[0.22em] uppercase bg-[#C5A059] text-[#1A1A1A]">
              {COMPANY.brandName}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-[10px] tracking-wide">
              <Images className="w-3 h-3 text-[#D4B472]" />
              {project.images.length} Project Photographs
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-[1.08] mb-4">
            {project.name}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm mb-8">
            <span>{project.type}</span>
            {project.location && (
              <span className="inline-flex items-center gap-1.5 text-[#D4B472]">
                <MapPin className="w-4 h-4" />
                {project.location}
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#project-enquiry"
              className="btn-gold inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] rounded-md"
            >
              Book A Site Visit <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={getWhatsAppUrl(
                `Hello ${COMPANY.brandName}! I would like to enquire about ${project.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase border border-[#25D366]/60 bg-[#25D366]/15 text-white hover:bg-[#25D366] transition-all rounded-md"
            >
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp Enquiry
            </a>
            <a
              href={COMPANY.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase border border-white/30 text-white hover:border-[#C5A059] hover:text-[#D4B472] transition-all rounded-md"
            >
              <Phone className="w-3.5 h-3.5" /> {COMPANY.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16 md:py-24 bg-ivory border-b border-[#E8DDD0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
              Project Overview
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-5">{project.name}</h2>
            <div className="w-10 h-0.5 bg-[#C5A059] mb-6" />
            <p className="text-charcoal text-base font-light leading-relaxed mb-4">
              {project.overview ??
                `${project.name} is presented by ${COMPANY.brandName} (${COMPANY.legalName}). Explore the complete project gallery below to view the architectural planning, entrance gateway, landscaped spaces, and layout visuals.`}
            </p>
            <p className="text-slate text-sm font-light leading-relaxed">
              For verified site location, current availability, plot layout details, and official documentation, please contact our team directly via WhatsApp, phone, or the site visit enquiry form below.
            </p>
          </div>

          <div className="lg:col-span-4 bg-cream border border-[#E8DDD0] rounded-md p-6 md:p-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-semibold mb-4">
              Quick Information
            </p>
            <dl className="space-y-4 text-sm">
              <div className="pb-3 border-b border-[#E8DDD0]">
                <dt className="text-[10px] tracking-[0.2em] uppercase text-slate">Project Name</dt>
                <dd className="font-semibold text-ink mt-1">{project.name}</dd>
              </div>
              <div className="pb-3 border-b border-[#E8DDD0]">
                <dt className="text-[10px] tracking-[0.2em] uppercase text-slate">Presented By</dt>
                <dd className="font-semibold text-ink mt-1">{COMPANY.brandName}</dd>
              </div>
              {project.location && (
                <div className="pb-3 border-b border-[#E8DDD0]">
                  <dt className="text-[10px] tracking-[0.2em] uppercase text-slate">Location</dt>
                  <dd className="font-semibold text-ink mt-1">{project.location}</dd>
                </div>
              )}
              <div>
                <dt className="text-[10px] tracking-[0.2em] uppercase text-slate">
                  Visual Gallery
                </dt>
                <dd className="font-semibold text-ink mt-1">
                  {project.images.length} Official Photographs
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Optional Supplied Project Details (only rendered when client supplies them) */}
      {optionalDetailSections.length > 0 && (
        <section className="py-16 md:py-20 bg-cream border-b border-[#E8DDD0]">
          <div className="max-w-[1360px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {optionalDetailSections.map((sec) => (
              <div
                key={sec.title}
                className="bg-white border border-[#F0E9DD] rounded-md p-6 md:p-7"
              >
                <h3 className="font-serif text-2xl text-ink mb-4">{sec.title}</h3>
                <ul className="space-y-2.5">
                  {sec.items?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Project Videos (only rendered if supplied) */}
      {project.videos && project.videos.length > 0 && (
        <section className="py-16 md:py-20 bg-ivory border-b border-[#E8DDD0]">
          <div className="max-w-[1360px] mx-auto px-5 md:px-10">
            <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
              Project Videos
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-8">Video Walkthrough</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.videos.map((src, idx) => (
                <video
                  key={idx}
                  src={src}
                  controls
                  className="w-full rounded-md border border-[#E8DDD0] bg-black"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full Project Photographs Gallery */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
                Visual Gallery
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink">
                {project.name}{" "}
                <span className="italic text-[#C5A059] font-light">Photographs</span>
              </h2>
            </div>
            <p className="text-xs tracking-[0.2em] uppercase text-slate">
              Click any image to view full screen ({project.images.length} photos)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {project.images.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group img-zoom relative h-[230px] md:h-[260px] overflow-hidden bg-white border border-[#F0E9DD] shadow-sm hover:shadow-xl transition-shadow cursor-pointer text-left"
              >
                <Image
                  src={src}
                  alt={`${project.name} photograph ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-semibold text-ink opacity-0 group-hover:opacity-100 transition-opacity">
                  {index + 1} / {project.images.length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Site Visit Booking & WhatsApp Enquiry */}
      <section id="project-enquiry" className="py-20 md:py-28 bg-ivory border-t border-[#E8DDD0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl rounded-md">
            <div className="lg:col-span-4 bg-[#0F3524] p-8 md:p-12 text-white flex flex-col justify-between">
              <div>
                <div className="mb-7">
                  <Logo
                    variant="icon"
                    className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(253,251,247,0.2)]"
                  />
                </div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] mb-2">
                  Site Visit &amp; Enquiry
                </p>
                <h2 className="font-serif text-3xl text-white mb-4">
                  Enquire About {project.name}
                </h2>
                <p className="text-white/65 text-sm font-light leading-relaxed mb-8">
                  Book a guided site visit or request complete project details directly from {COMPANY.brandName}.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello ${COMPANY.brandName}! I would like to book a site visit and get details for ${project.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-md bg-[#25D366] text-white text-[11px] font-bold tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                >
                  <WhatsAppIcon className="w-4 h-4" /> WhatsApp Enquiry
                </a>
                <a
                  href={COMPANY.contact.phoneHref}
                  className="w-full py-3.5 px-5 rounded-md border border-white/25 text-white text-[11px] font-bold tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 hover:border-[#C5A059] hover:text-[#D4B472] transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call {COMPANY.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 bg-white p-8 md:p-12">
              <ContactForm defaultProject={project.name} />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Projects */}
      <section className="py-16 md:py-24 bg-[#F0E9DD] border-t border-[#E8DDD0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-2">
                More From {COMPANY.brandName}
              </p>
              <h2 className="font-serif text-3xl text-ink">Explore Other Projects</h2>
            </div>
            <Link
              href="/#projects"
              className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C5A059] hover:underline"
            >
              View All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group bg-white rounded-md overflow-hidden border border-[#E8DDD0] hover:shadow-lg transition-all"
              >
                <div className="img-zoom relative h-44 overflow-hidden">
                  <Image
                    src={item.coverImage}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#C5A059] font-semibold">
                    {item.images.length} Photos
                  </p>
                  <h3 className="font-serif text-xl text-ink mt-1 group-hover:text-[#C5A059] transition-colors">
                    {item.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[300] bg-black/92 flex items-center justify-center p-4 md:p-10"
          onClick={closeLightbox}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 md:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative w-full max-w-5xl h-[75vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={project.images[lightboxIndex]}
              alt={`${project.name} photograph ${lightboxIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 md:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/80 text-xs tracking-[0.2em] uppercase">
            {project.name} &mdash; {lightboxIndex + 1} / {project.images.length}
          </div>
        </div>
      )}
    </>
  );
}
