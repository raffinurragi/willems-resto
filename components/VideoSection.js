"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Photo from "./Photo";
import { useLang } from "./LanguageProvider";

export default function VideoSection() {
  const { video } = siteConfig;
  const { ui, tr } = useLang();
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    setPlaying(true);
    // Tunggu elemen video dirender lalu putar
    requestAnimationFrame(() => ref.current?.play());
  };

  return (
    <section className="section-pad bg-video">
      <div className="container-luxe">
        <SectionHeading eyebrow={ui.video.eyebrow} title={tr(video.title)} subtitle={tr(video.subtitle)} />

        <Reveal delay={0.2} className="mt-14">
          <div className="relative mx-auto max-w-5xl">
            <div className="relative aspect-video w-full overflow-hidden bg-charcoal shadow-[0_40px_90px_-30px_rgba(0,0,0,1)]">
              {video.src ? (
                playing ? (
                  <video
                    ref={ref}
                    src={video.src}
                    poster={images.videoPoster}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={start}
                    aria-label={ui.video.play}
                    className="group absolute inset-0"
                  >
                    <Photo
                      src={images.videoPoster}
                      alt={ui.video.posterAlt}
                      fill
                      sizes="(min-width: 1024px) 64rem, 95vw"
                      className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-ink/40 transition-colors duration-500 group-hover:bg-ink/20" />
                    <span className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ink/40 text-gold backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink">
                      <Play size={30} className="ml-1" />
                    </span>
                  </button>
                )
              ) : (
                <>
                  <Photo
                    src={images.videoPoster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 64rem, 95vw"
                    className="object-cover opacity-70"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/35 px-6 text-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/70 bg-ink/50 backdrop-blur-sm">
                      <Play size={28} className="ml-1 text-gold" />
                    </span>
                    <p className="text-xs uppercase tracking-[0.25em] text-ivory/85">
                      {ui.video.placeholder}
                    </p>
                    <p className="max-w-sm text-xs text-ivory/60">
                      {ui.video.hintBefore} <code className="text-gold">video.src</code>{" "}
                      {ui.video.hintMiddle} <code className="text-gold">config/site.js</code>{" "}
                      {ui.video.hintAfter}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
