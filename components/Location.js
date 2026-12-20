"use client";

import { Clock, Mail, MapPin, Navigation } from "lucide-react";
import {
  siteConfig,
  hasLocation,
  mapsEmbedSrc,
  mapsDirectionsHref,
} from "@/config/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";
import { useReservation } from "./ReservationProvider";

export default function Location() {
  const { location } = siteConfig;
  const { ui, tr } = useLang();
  const { open } = useReservation();
  const ready = hasLocation();
  const embed = mapsEmbedSrc();
  const directions = mapsDirectionsHref();

  return (
    <section id="location" className="section-pad bg-location">
      <div className="container-luxe">
        <SectionHeading
          eyebrow={ui.location.eyebrow}
          title={ui.location.title}
          subtitle={ui.location.subtitle}
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="card-luxe flex h-full flex-col justify-center gap-6 p-8 md:p-10">
              <MapPin size={26} className="text-gold" />
              <h3 className="font-serif text-3xl">{siteConfig.name}</h3>
              <p className="text-sm leading-relaxed text-mute">
                {location.address || ui.location.addressPlaceholder}
              </p>

              <ul className="space-y-3 pt-2 text-sm text-mute">
                {siteConfig.hours.map((h, i) => (
                  <li key={i} className="flex gap-3">
                    <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
                    <span>
                      <span className="block text-ivory/85">{tr(h.days)}</span>
                      {h.time}
                    </span>
                  </li>
                ))}
                <li className="flex gap-3">
                  <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="break-all transition-colors hover:text-gold"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              </ul>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                {directions ? (
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                  >
                    <Navigation size={16} />
                    {ui.location.getDirections}
                  </a>
                ) : (
                  <span className="text-[0.65rem] uppercase tracking-[0.22em] text-mute">
                    {ui.location.directionsPending}
                  </span>
                )}
                <button type="button" onClick={open} className="btn btn-outline">
                  {ui.nav.reservation}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-gold/30 bg-charcoal shadow-[0_30px_70px_-30px_rgba(0,0,0,1),0_0_50px_-20px_rgba(249, 183, 100,0.3)] md:aspect-[16/10]">
              {ready && embed ? (
                <iframe
                  title={`${ui.location.mapTitle} ${siteConfig.name}`}
                  src={embed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(30rem_20rem_at_50%_50%,rgba(249, 183, 100,0.12),transparent_70%)] px-6 text-center">
                  <MapPin size={34} className="text-gold" />
                  <p className="text-xs uppercase tracking-[0.25em] text-ivory/80">
                    {ui.location.mapNotSet}
                  </p>
                  <p className="max-w-sm text-xs text-mute">
                    {ui.location.mapHintBefore} <code className="text-gold">location.address</code>{" "}
                    {ui.location.mapHintOr} <code className="text-gold">location.coordinates</code>{" "}
                    {ui.location.mapHintIn} <code className="text-gold">config/site.js</code>{" "}
                    {ui.location.mapHintAfter}
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
