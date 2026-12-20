import { siteConfig, waNumber } from "@/config/site";
import { ui } from "@/config/i18n";

/** Format tanggal YYYY-MM-DD sesuai bahasa, mis. "Senin, 7 Desember 2026" / "Monday, 7 December 2026" */
export function formatDate(value, lang = "id") {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(ui[lang].wa.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Susun pesan reservasi dalam bahasa yang dipilih pengunjung. */
export function buildReservationMessage({ name, date, time, guests, notes }, lang = "id") {
  const w = ui[lang].wa;
  const lines = [
    w.greeting(siteConfig.name),
    "",
    `${w.name}: ${name}`,
    `${w.date}: ${formatDate(date, lang)}`,
    `${w.time}: ${time}`,
    `${w.guests}: ${guests}`,
    `${w.notes}: ${notes && notes.trim() ? notes.trim() : "-"}`,
    "",
    w.closing,
  ];
  return lines.join("\n");
}

/** URL WhatsApp Click-to-Chat. */
export function buildWhatsAppUrl(message) {
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}
