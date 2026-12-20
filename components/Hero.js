"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";
import { useReservation } from "./ReservationProvider";
import { useLang } from "./LanguageProvider";
import Photo from "./Photo";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { hero } = siteConfig;
  const { open } = useReservation();
  const { ui, tr } = useLang();

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {hero.videoSrc ? (
          <video
            className="h-full w-full object-cover"
            src={hero.videoSrc}
            poster={images.hero}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="relative h-full w-full animate-slowzoom">
            <Photo
              src={images.hero}
              alt={ui.hero.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
        {/* Lapisan gelap berlapis + pendar emas hangat */}
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
        <div className="absolute inset-0 bg-[radial-gradient(60rem_34rem_at_50%_105%,rgba(249, 183, 100,0.28),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40rem_28rem_at_85%_5%,rgba(249, 183, 100,0.14),transparent_60%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="eyebrow"
        >
          {hero.eyebrow}
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="mt-6 font-serif text-3xl font-light italic text-gold md:text-4xl"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.h1
          key={tr(hero.headline)}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease }}
          className="mt-8 font-serif text-5xl font-light leading-[1.05] md:text-7xl lg:text-8xl"
        >
          {tr(hero.headline)}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease }}
          className="mt-10 max-w-xl text-sm leading-relaxed text-ivory/80 md:text-base"
        >
          {tr(hero.subheadline)}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease }}
          className="mt-12 flex flex-col gap-4 sm:flex-row"
        >
          <a href="#menu" className="btn btn-gold">
            {ui.hero.exploreMenu}
          </a>
          <button type="button" onClick={open} className="btn btn-outline">
            {ui.hero.makeReservation}
          </button>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label={ui.hero.scrollDown}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold/80 transition-colors hover:text-gold"
      >
        <ChevronDown size={28} className="animate-bounce" />
      </a>
    </section>
  );
}
