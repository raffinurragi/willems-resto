"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_LANG, LANGS, STORAGE_KEY, ui } from "@/config/i18n";

const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  setLang: () => {},
  ui: ui[DEFAULT_LANG],
  tr: (v) => v,
});

export function useLang() {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG);

  // Pulihkan pilihan tersimpan; bila belum ada, ikuti bahasa browser.
  useEffect(() => {
    let next = DEFAULT_LANG;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) next = saved;
      else if (!(navigator.language || "id").toLowerCase().startsWith("id")) next = "en";
    } catch {
      /* localStorage tidak tersedia — pakai default */
    }
    setLangState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l) => {
    if (!LANGS.includes(l)) return;
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* abaikan */
    }
  }, []);

  /** Ambil teks sesuai bahasa dari objek { id, en }; string biasa dikembalikan apa adanya. */
  const tr = useCallback(
    (v) => (v && typeof v === "object" ? v[lang] ?? v[DEFAULT_LANG] : v),
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, ui: ui[lang], tr }), [lang, setLang, tr]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
