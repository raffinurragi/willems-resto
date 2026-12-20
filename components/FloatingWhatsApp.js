"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLang } from "./LanguageProvider";

/** Tombol WhatsApp melayang dengan pesan otomatis sesuai bahasa. */
export default function FloatingWhatsApp() {
  const { ui } = useLang();
  return (
    <a
      href={buildWhatsAppUrl(ui.floatWa.message)}
      target="_blank"
      rel="noopener noreferrer"
      title={ui.floatWa.label}
      aria-label={ui.floatWa.label}
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_12px_30px_-8px_rgba(249,183,100,0.6)] transition-all duration-500 hover:scale-110 hover:bg-gold-light md:bottom-8 md:right-8"
    >
      <MessageCircle size={24} />
    </a>
  );
}
