"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { projects } from "@/lib/data";

export function LifestyleAmenities() {
  const heroWide = projects[0]?.images[1] || projects[0]?.coverImage;
  const gateImg = projects[2]?.coverImage;
  const bottomItems = [
    { img: projects[3]?.coverImage, label: "Grand Entrance Architecture" },
    { img: projects[4]?.images[8] || projects[4]?.coverImage, label: "Landscaped Community Parks" },
    { img: projects[1]?.images[1] || projects[1]?.coverImage, label: "Planned Township Living" },
  ];

  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12"
        >
          <div>
            <p className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-sans font-semibold mb-3">
              Community Life
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink">
              Where Families
              <br />
              <span className="italic text-[#C5A059] font-light">Flourish</span>
            </h2>
          </div>
          <p className="text-charcoal font-light max-w-sm leading-relaxed">
            हमारा मानना है कि जमीन केवल एक संपत्ति नहीं, बल्कि परिवार के भविष्य और आने वाली पीढ़ियों की विरासत है।
          </p>
        </motion.div>

        <div className="grid grid-cols-12 gap-3 md:gap-5">
          {/* Top row — 2 images */}
          <div className="col-span-12 md:col-span-8 flex flex-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="img-zoom relative h-[250px] md:h-[400px] overflow-hidden"
            >
              <Image
                src={heroWide}
                alt="Krishna Virasat Aerial Township Planning"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-serif text-2xl mb-1">Thoughtful Planning</p>
                <p className="text-[11px] font-light tracking-wide">Gated Township Environment</p>
              </div>
            </motion.div>
          </div>
          <div className="col-span-12 md:col-span-4 flex flex-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="img-zoom relative h-[250px] md:h-[400px] overflow-hidden"
            >
              <Image
                src={gateImg}
                alt="Shree Krishna Van Entrance Gate"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-serif text-2xl mb-1">Grand Entrances</p>
                <p className="text-[11px] font-light tracking-wide">Signature Architectural Identity</p>
              </div>
            </motion.div>
          </div>

          {/* Bottom row — 3 images */}
          {bottomItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="col-span-12 sm:col-span-6 md:col-span-4 img-zoom relative h-[200px] overflow-hidden"
            >
              <Image
                src={item.img}
                alt={item.label}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-serif text-base">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
