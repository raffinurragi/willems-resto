"use client";

import { useEffect, useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useReservation } from "./ReservationProvider";
import { useLang } from "./LanguageProvider";
import LanguageSwitch from "./LanguageSwitch";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open } = useReservation();
  const { ui } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        solid
          ? "border-b border-gold/20 bg-ink/90 py-3 shadow-[0_10px_40px_-18px_rgba(249, 183, 100,0.35)] backdrop-blur-md md:py-4"
          : "bg-gradient-to-b from-black/70 to-transparent py-5 md:py-7"
      }`}
    >
      <div className="container-luxe flex items-center justify-between gap-3 px-5 md:px-10">
        <a href="#home" className="group flex flex-col leading-none" aria-label={siteConfig.name}>
          <span className="font-serif text-2xl font-medium tracking-wide text-ivory">
            Willem&apos;s
          </span>
          <span className="mt-1 text-[0.55rem] uppercase tracking-[0.35em] text-gold">
            Resto, Cafe &amp; Bar
          </span>
        </a>

        <nav className="hidden items-center gap-10 lg:flex" aria-label={ui.nav.main}>
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-[0.7rem] uppercase tracking-[0.22em] text-ivory/85 transition-colors hover:text-gold"
            >
              {ui.nav[item.key]}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <LanguageSwitch />
          <button
            type="button"
            onClick={open}
            className="btn btn-outline hidden !px-6 !py-2.5 lg:inline-flex"
          >
            {ui.nav.reservation}
          </button>
          <button
            type="button"
            className="text-ivory lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? ui.nav.closeMenu : ui.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-gradient-to-b from-ink to-charcoal transition-all duration-500 lg:hidden ${
          mobileOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-7 px-6 py-10" aria-label={ui.nav.mobile}>
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-2xl text-ivory transition-colors hover:text-gold"
            >
              {ui.nav[item.key]}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              open();
            }}
            className="btn btn-gold mt-2"
          >
            {ui.nav.reservation}
          </button>
        </nav>
      </div>
    </header>
  );
}
