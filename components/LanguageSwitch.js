"use client";

import { useLang } from "./LanguageProvider";

/** Bendera Indonesia (lingkaran) */
function FlagID() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id="flag-id-clip">
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-id-clip)">
        <rect width="32" height="16" fill="#E70011" />
        <rect y="16" width="32" height="16" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/** Bendera Inggris / Union Jack (lingkaran) */
function FlagUK() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id="flag-uk-clip">
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-uk-clip)">
        <rect width="32" height="32" fill="#012169" />
        <path d="M0 0L32 32M32 0L0 32" stroke="#FFFFFF" strokeWidth="6.4" />
        <path d="M0 0L32 32M32 0L0 32" stroke="#C8102E" strokeWidth="2.4" />
        <path d="M16 0V32M0 16H32" stroke="#FFFFFF" strokeWidth="10.7" />
        <path d="M16 0V32M0 16H32" stroke="#C8102E" strokeWidth="6.4" />
      </g>
    </svg>
  );
}

/**
 * Tombol bahasa tunggal: menampilkan bendera bahasa yang AKTIF.
 * Klik → beralih ke bahasa lainnya (ID → EN, EN → ID).
 */
export default function LanguageSwitch({ className = "" }) {
  const { lang, setLang } = useLang();
  const isID = lang === "id";
  const label = isID ? "Switch to English" : "Ganti ke Bahasa Indonesia";

  return (
    <button
      type="button"
      onClick={() => setLang(isID ? "en" : "id")}
      title={label}
      aria-label={label}
      className={`group relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-ivory/30 transition-all duration-500 hover:scale-110 hover:ring-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
    >
      <span key={lang} className="block h-full w-full animate-[flagin_0.4s_ease-out]">
        {isID ? <FlagID /> : <FlagUK />}
      </span>
    </button>
  );
}
