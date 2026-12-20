"use client";

import { Clock, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, mapsDirectionsHref } from "@/config/site";
import { useLang } from "./LanguageProvider";

export default function Footer() {
  const maps = mapsDirectionsHref();
  const { ui, tr } = useLang();

  return (
    <footer id="contact" className="section-edge bg-footer px-6 pb-10 pt-20 md:px-10">
      <div className="container-luxe">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-serif text-3xl">Willem&apos;s</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.35em] text-gold">
              Resto, Cafe &amp; Bar
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="eyebrow">{ui.footer.contact}</h4>
            <ul className="mt-6 space-y-4 text-sm text-mute">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{siteConfig.location.address || ui.footer.addressPlaceholder}</span>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={16} className="mt-0.5 shrink-0 text-gold" />
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.number.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  {siteConfig.whatsapp.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-gold"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Instagram size={16} className="mt-0.5 shrink-0 text-gold" />
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  {siteConfig.instagram.handle}
                </a>
              </li>
              {maps && (
                <li className="flex gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                  <a
                    href={maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold"
                  >
                    {ui.footer.googleMaps}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="eyebrow">{ui.footer.hours}</h4>
            <ul className="mt-6 space-y-4 text-sm text-mute">
              {siteConfig.hours.map((h, i) => (
                <li key={i} className="flex gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>
                    <span className="block text-ivory/85">{tr(h.days)}</span>
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick nav */}
          <div>
            <h4 className="eyebrow">{ui.footer.quickNav}</h4>
            <ul className="mt-6 space-y-3 text-sm text-mute">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-gold">
                    {ui.nav[item.key]}
                  </a>
                </li>
              ))}
              <li>
                <a href="#location" className="transition-colors hover:text-gold">
                  {ui.nav.location}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-gold/15 pt-8 text-xs text-mute md:flex-row">
          <p>
            © {siteConfig.year} Willem&apos;s Resto, Cafe &amp; Bar · {siteConfig.legalName}. {ui.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
