/**
 * ============================================================
 *  DATA GALERI — edit di sini
 * ============================================================
 *  Foto fisik diatur di config/images.js (images.gallery[id]).
 *  `ratio` mengatur proporsi kartu pada layout masonry:
 *    "portrait" (3:4) | "landscape" (4:3) | "square" (1:1)
 *  `category` salah satu id di `galleryCategories`.
 *  `alt` dan `label` dalam dua bahasa { id, en }.
 */

export const galleryCategories = [
  { id: "all", label: { id: "Semua", en: "All" } },
  { id: "interior", label: { id: "Interior", en: "Interior" } },
  { id: "exterior", label: { id: "Eksterior", en: "Exterior" } },
  { id: "food", label: { id: "Makanan & Minuman", en: "Food & Drinks" } },
  { id: "dining", label: { id: "Bersantap", en: "Dining" } },
  { id: "event", label: { id: "Acara", en: "Events" } },
];

export const galleryItems = [
  { id: "g1", category: "interior", ratio: "portrait", alt: { id: "Interior restoran", en: "Restaurant interior" } },
  { id: "g2", category: "food", ratio: "landscape", alt: { id: "Hidangan utama", en: "Main course" } },
  { id: "g3", category: "exterior", ratio: "square", alt: { id: "Eksterior restoran", en: "Restaurant exterior" } },
  { id: "g4", category: "dining", ratio: "landscape", alt: { id: "Suasana bersantap", en: "Dining ambience" } },
  { id: "g5", category: "food", ratio: "portrait", alt: { id: "Signature drink", en: "Signature drink" } },
  { id: "g6", category: "event", ratio: "square", alt: { id: "Momen spesial", en: "Special moment" } },
  { id: "g7", category: "interior", ratio: "landscape", alt: { id: "Area bar", en: "Bar area" } },
  { id: "g8", category: "dining", ratio: "portrait", alt: { id: "Meja makan", en: "Dining table" } },
  { id: "g9", category: "food", ratio: "square", alt: { id: "Hidangan penutup", en: "Dessert" } },
];
