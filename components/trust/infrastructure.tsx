"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Route, TreePine, Shield, Landmark, SunMedium, Building2 } from "lucide-react";
import { projects } from "@/lib/data";

const visualFeatures = [
  {
    icon: Landmark,
    title: "Grand Entrance Gates",
    desc: "Distinctive gated archways designed for welcoming community arrival",
  },
  {
    icon: Route,
    title: "Internal Roads",
    desc: "Well-laid internal pathways connecting residential blocks smoothly",
  },
  {
    icon: TreePine,
    title: "Green Parks & Lawns",
    desc: "Landscaped parks and open green spaces for families and elders",
  },
  {
    icon: Building2,
    title: "Community Spaces",
    desc: "Dedicated gathering areas, temple spaces, and recreational corners",
  },
  {
    icon: SunMedium,
    title: "Street Lighting",
    desc: "Illuminated avenues and landscaped pathways across the layout",
  },
  {
    icon: Shield,
    title: "Gated Perimeter",
    desc: "Structured boundary walls and entry points for peaceful living",
  },
];

export function Infrastructure() {
  const stripImages = [
    { src: projects[0]?.images[15] || projects[0]?.coverImage, alt: "Krishna Virasat Park" },
    { src: projects[1]?.images[2] || projects[1]?.coverImage, alt: "Ram Niwas The Bagh Pavilion" },
    { src: projects[2]?.images[1] || projects[2]?.coverImage, alt: "Shree Krishna Van Walkway" },
    { src: projects[4]?.images[8] || projects[4]?.coverImage, alt: "Virdavan Yash Vihar Park" },
  ];

  return (
    <section id="amenities" className="py-20 md:py-32 bg-ivory border-t border-[#E8DDD0]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
            Planned Environment
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink mb-5">
            Thoughtful Township Design
          </h2>
          <p className="text-charcoal font-light text-base max-w-xl mx-auto leading-relaxed">
            Every project presented by DHAN DHARA GROUP focuses on quality environments, open green spaces, and long-term family value.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {visualFeatures.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group flex flex-col items-center text-center p-6 md:p-7 bg-white rounded-md border border-[#F0E9DD] hover:border-[#C5A059]/40 hover:shadow-lg transition-all duration-400 cursor-default card-lift"
            >
              <div className="w-14 h-14 rounded-full bg-[#F8F4ED] flex items-center justify-center mb-5 group-hover:bg-[#C5A059]/10 transition-colors duration-400">
                <a.icon className="w-6 h-6 text-[#C5A059]" />
              </div>
              <h4 className="text-[11px] font-bold tracking-wide uppercase text-ink mb-2">
                {a.title}
              </h4>
              <p className="text-[11px] text-slate font-light leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual showcase strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {stripImages.map((img, i) => (
            <div key={i} className="img-zoom relative h-[140px] md:h-[180px] overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
