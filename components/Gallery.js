"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { galleryCategories, galleryItems } from "@/config/gallery";
import { images } from "@/config/images";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import Photo from "./Photo";
import { useLang } from "./LanguageProvider";

const ratioClass = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const { ui, tr } = useLang();

  const items = (
    filter === "all" ? galleryItems : galleryItems.filter((i) => i.category === filter)
  ).map((i) => ({ ...i, src: images.gallery[i.id], altText: tr(i.alt) }));

  return (
    <section id="gallery" className="section-pad bg-gallery">
      <div className="container-luxe">
        <SectionHeading
          eyebrow={ui.gallery.eyebrow}
          title={ui.gallery.title}
          subtitle={ui.gallery.subtitle}
        />

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {galleryCategories.map((cat) => {
              const selected = cat.id === filter;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  aria-pressed={selected}
                  className={`relative pb-2 text-[0.7rem] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    selected ? "text-gold" : "text-ivory/70 hover:text-ivory"
                  }`}
                >
                  {tr(cat.label)}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 ${
                      selected ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Masonry via CSS columns */}
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`${ui.gallery.zoom}: ${item.altText}`}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden border border-gold/20 shadow-[0_24px_50px_-28px_rgba(0,0,0,1)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_30px_60px_-26px_rgba(0,0,0,1),0_0_40px_-12px_rgba(249, 183, 100,0.4)]"
            >
              <div
                className={`relative w-full ${ratioClass[item.ratio] || ratioClass.square}`}
              >
                <Photo
                  src={item.src}
                  alt={item.altText}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
                  className="object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0 transition-colors duration-500 group-hover:from-ink/85 group-hover:via-ink/35 group-hover:to-ink/35">
                <Expand
                  size={28}
                  className="translate-y-3 text-gold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                />
                <span className="absolute bottom-4 left-4 right-4 translate-y-3 text-left font-serif text-lg italic text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.altText}
                </span>
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      <Lightbox
        items={items}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
    </section>
  );
}
