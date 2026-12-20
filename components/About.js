"use client";

import { BadgeCheck, Fish, Users, PartyPopper, Armchair } from "lucide-react";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";
import Reveal from "./Reveal";
import Photo from "./Photo";
import { useLang } from "./LanguageProvider";

const icons = {
  halal: BadgeCheck,
  seafood: Fish,
  space: Users,
  events: PartyPopper,
  cozy: Armchair,
};

export default function About() {
  const { about, highlights, closing } = siteConfig;
  const { ui, tr } = useLang();

  return (
    <section id="about" className="section-pad bg-about">
      <div className="container-luxe">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Images */}
          <div className="relative pb-10 lg:col-span-6">
            <Reveal className="relative w-[85%]">
              <div className="relative aspect-[4/5] overflow-hidden shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]">
                <Photo
                  src={images.about.main}
                  alt={ui.about.mainAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 85vw"
                  className="object-cover transition-transform duration-[1500ms] hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={0.2} className="absolute bottom-0 right-0 w-[52%]">
              <div className="relative aspect-square overflow-hidden border-8 border-[#0e0d0b] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]">
                <Photo
                  src={images.about.secondary}
                  alt={ui.about.secondaryAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover transition-transform duration-[1500ms] hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          {/* Text */}
          <div className="flex flex-col gap-8 pt-10 lg:col-span-6 lg:pl-10 lg:pt-0">
            <Reveal>
              <span className="eyebrow">{tr(about.eyebrow)}</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">
                {tr(about.title)}
              </h2>
            </Reveal>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.08}>
                <p className="text-sm leading-[1.9] text-ivory/65 md:text-base">{tr(p)}</p>
              </Reveal>
            ))}

            <div className="mt-4 grid grid-cols-3 gap-4">
              {about.facts.map((f, i) => (
                <Reveal key={i} delay={0.1 * i}>
                  <p className="font-serif text-3xl text-gold md:text-4xl">{f.value}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-mute">
                    {tr(f.label)}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Keunggulan */}
        <div className="mt-32 md:mt-40">
          <Reveal>
            <div className="flex flex-col items-center gap-5 text-center">
              <span className="eyebrow">{tr(highlights.eyebrow)}</span>
              <h2 className="font-serif text-4xl font-light md:text-5xl">{tr(highlights.title)}</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {highlights.items.map((item, i) => {
              const Icon = icons[item.icon] || BadgeCheck;
              // 3 kartu di baris pertama, 2 kartu lebar di baris kedua
              const span = i < 3 ? "lg:col-span-2" : "lg:col-span-3";
              return (
                <Reveal key={item.icon} delay={0.08 * i} className={span}>
                  <div className="card-luxe h-full p-8">
                    <Icon size={26} strokeWidth={1.4} className="text-gold" />
                    <h3 className="mt-6 font-serif text-2xl">{tr(item.title)}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mute">{tr(item.text)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Lebih dari sekadar restoran */}
        <Reveal className="mx-auto mt-32 max-w-3xl text-center md:mt-40">
          <h2 className="font-serif text-3xl font-light md:text-4xl">{tr(closing.title)}</h2>
          <div className="mt-8 space-y-5">
            {closing.paragraphs.map((p, i) => (
              <p key={i} className="text-sm leading-[1.9] text-ivory/65 md:text-base">
                {tr(p)}
              </p>
            ))}
          </div>
          <p className="mt-10 font-serif text-xl italic leading-relaxed text-gold md:text-2xl">
            {tr(closing.signature)}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
