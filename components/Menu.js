"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChefHat, Download, Search, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";
import { menuCategories, menuItems, formatPrice } from "@/config/menu";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Photo from "./Photo";
import { useLang } from "./LanguageProvider";

function Badge({ type }) {
  const { ui } = useLang();
  if (type === "signature")
    return (
      <span className="badge badge-signature">
        <Star size={11} fill="currentColor" /> {ui.menu.signature}
      </span>
    );
  if (type === "chef")
    return (
      <span className="badge badge-chef">
        <ChefHat size={12} /> {ui.menu.chef}
      </span>
    );
  return null;
}

function MenuCard({ item }) {
  const { tr } = useLang();
  const name = tr(item.name);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className={`card-luxe flex h-full flex-col ${item.badge ? "card-featured" : ""}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Photo
            src={images.menu[item.id]}
            alt={name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
            className="object-cover transition-transform duration-[1400ms] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14120f]/85 via-transparent to-transparent" />
          {item.badge && (
            <div className="absolute left-4 top-4 z-10">
              <Badge type={item.badge} />
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-7">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl leading-snug">{name}</h3>
            <span className="shrink-0 text-sm tracking-wide text-gold">
              {formatPrice(item.price)}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-mute">{tr(item.description)}</p>
        </div>
      </div>
    </motion.article>
  );
}

export default function Menu() {
  const [active, setActive] = useState(menuCategories[0].id);
  const { lang, ui, tr } = useLang();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  // Saat mencari: telusuri semua kategori (nama & deskripsi pada bahasa aktif)
  const items = q
    ? menuItems.filter((i) =>
        `${tr(i.name)} ${tr(i.description)}`.toLowerCase().includes(q)
      )
    : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="section-pad bg-menu">
      <div className="container-luxe">
        <SectionHeading
          eyebrow={ui.menu.eyebrow}
          title={ui.menu.title}
          subtitle={ui.menu.subtitle}
        />

        {/* Pencarian */}
        <Reveal delay={0.2}>
          <div className="relative mx-auto mt-14 max-w-md">
            <Search size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.menu.search}
              aria-label={ui.menu.searchLabel}
              className="input-luxe !py-3 pl-8"
            />
          </div>
        </Reveal>

        {/* Filter */}
        <Reveal delay={0.2}>
          <div
            role="tablist"
            aria-label={ui.menu.tablist}
            className={`mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 transition-opacity duration-300 ${q ? "opacity-30" : ""}`}
          >
            {menuCategories.map((cat) => {
              const selected = cat.id === active;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(cat.id)}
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

        {/* Grid */}
        <motion.div layout className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {items.length === 0 && (
          <p className="mt-14 text-center text-sm text-mute">{ui.menu.noResults}</p>
        )}

        {/* Download PDF */}
        <Reveal delay={0.1} className="mt-16 flex justify-center">
          <a
            href={siteConfig.menuPdf.file[lang]}
            download={siteConfig.menuPdf.downloadName[lang]}
            className="btn btn-outline"
          >
            <Download size={16} />
            {ui.menu.downloadPdf}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
