/**
 * ============================================================
 *  KONFIGURASI UTAMA — Willem's Resto, Cafe & Bar
 * ============================================================
 *  Ubah data di file ini untuk memperbarui seluruh website.
 *  Semua nilai bertanda "TODO" adalah PLACEHOLDER yang harus
 *  diganti dengan informasi asli restoran.
 */

export const siteConfig = {
  name: "Willem's Resto, Cafe & Bar",
  shortName: "Willem's",
  legalName: "PT Aido Boga Tama",
  tagline: "Willem's for Lake Toba", // dari formulir klien
  description: {
    id: "Willem's Resto, Cafe & Bar — destinasi kuliner di kawasan Samosir: hidangan halal, spesialis seafood, dan tempat luas berkapasitas hingga 300 orang.",
    en: "Willem's Resto, Cafe & Bar — a culinary destination in Samosir: halal dishes, seafood specialities and a spacious venue for up to 300 guests.",
  },
  url: "https://www.example.com", // TODO: ganti dengan domain asli
  year: 2026,

  /* ---------- WhatsApp ----------
   * Format: kode negara tanpa "+" dan tanpa spasi/strip.
   * Contoh Indonesia: 6281234567890
   */
  whatsapp: {
    number: "6282189759330",
    display: "+62 821-8975-9330",
  },

  email: "willems@aidopratama.com",

  /* ---------- Kontak & sosial ---------- */
  instagram: {
    handle: "@willems_laketoba",
    url: "https://www.instagram.com/willems_laketoba/",
  },

  /* ---------- Lokasi ----------
   * Isi salah satu/lebih:
   *  - address + coordinates  -> peta & arah dibuat otomatis
   *  - mapsEmbedUrl           -> URL "src" dari Google Maps > Share > Embed a map
   *  - mapsDirectionsUrl      -> URL tautan "Get Directions" (opsional)
   * Selama alamat masih kosong, section lokasi menampilkan pesan placeholder
   * dan TIDAK menampilkan lokasi palsu.
   */
  location: {
    address: "Jl. Pulau Samosir, Garoga, Kec. Simanindo, Kab. Samosir",
    coordinates: { lat: null, lng: null }, // opsional: isi { lat, lng } agar peta lebih presisi
    mapsEmbedUrl: "", // opsional: dari Google Maps > Share > Embed a map
    mapsDirectionsUrl: "https://maps.app.goo.gl/bg3rJx849zbw6H7g9",
  },

  /* ---------- Jam operasional ---------- */
  hours: [
    { days: { id: "Senin – Kamis", en: "Monday – Thursday" }, time: "10.00 – 22.00" },
    { days: { id: "Jumat – Minggu", en: "Friday – Sunday" }, time: "11.00 – 23.00" },
  ],
  // Untuk SEO (schema.org)
  hoursSchema: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "22:00" },
    { days: ["Friday", "Saturday", "Sunday"], opens: "11:00", closes: "23:00" },
  ],

  /* ---------- Menu PDF ---------- */
  menuPdf: {
    // Satu PDF per bahasa. Timpa file ini dengan PDF buatan desainer (nama sama).
    file: {
      id: "/menu/Willems-Resto-Menu-ID.pdf",
      en: "/menu/Willems-Resto-Menu-EN.pdf",
    },
    downloadName: {
      id: "Willems-Resto-Cafe-Bar-Menu-ID.pdf",
      en: "Willems-Resto-Cafe-Bar-Menu-EN.pdf",
    },
  },

  /* ---------- Navigasi ---------- */
  // `key` mengacu ke label di config/i18n.js (ui.<lang>.nav.<key>)
  nav: [
    { key: "home", href: "#home" },
    { key: "about", href: "#about" },
    { key: "menu", href: "#menu" },
    { key: "gallery", href: "#gallery" },
    { key: "contact", href: "#contact" },
  ],

  /* ---------- Hero ----------
   * Foto hero diatur di config/images.js (bukan di sini).
   * Untuk video hero: taruh file di /public/videos/hero.mp4 lalu isi videoSrc.
   */
  hero: {
    eyebrow: "Resto · Cafe · Bar",
    headline: {
      id: "Pengalaman Bersantap yang Luar Biasa",
      en: "An Extraordinary Dining Experience",
    },
    subheadline: {
      id: "Hidangan pilihan, kopi, dan signature drinks dalam suasana hangat yang dirancang untuk momen yang layak dikenang.",
      en: "Curated dishes, coffee and signature drinks in a warm setting designed for moments worth remembering.",
    },
    videoSrc: "", // opsional, contoh: "/videos/hero.mp4"
  },

  /* ---------- About ----------
   * Teks netral tanpa klaim sejarah/penghargaan. Ganti dengan cerita asli
   * restoran bila sudah siap. Foto diatur di config/images.js.
   */
  about: {
    eyebrow: { id: "Tentang Kami", en: "About Us" },
    title: {
      id: "Pengalaman Kuliner, Kenyamanan, dan Kebersamaan di Jantung Samosir",
      en: "Culinary Experience, Comfort and Togetherness in the Heart of Samosir",
    },
    paragraphs: [
      {
        id: "Willem's Resto, Cafe & Bar merupakan destinasi kuliner di kawasan Samosir yang menghadirkan perpaduan cita rasa, kenyamanan, dan pelayanan berkualitas.",
        en: "Willem's Resto, Cafe & Bar is a culinary destination in the Samosir area that brings together flavour, comfort and quality service.",
      },
      {
        id: "Kami menyajikan beragam pilihan hidangan halal dengan menu unggulan serta berbagai hidangan pilihan lainnya yang dapat dinikmati bersama keluarga, teman, maupun rekan bisnis.",
        en: "We serve a variety of halal dishes, with signature menus and many other selections to be enjoyed with family, friends or business associates.",
      },
      {
        id: "Didukung bangunan yang luas dengan kapasitas hingga 300 orang, Willem's menjadi pilihan tepat untuk berbagai kebutuhan, mulai dari kunjungan pribadi, makan bersama keluarga, hingga penyelenggaraan acara dalam skala besar.",
        en: "With a spacious building that holds up to 300 guests, Willem's is the right choice for every occasion — from a personal visit and family meals to large-scale events.",
      },
    ],
    // Angka/fakta singkat (dari formulir klien)
    facts: [
      { value: "300", label: { id: "Kapasitas tamu", en: "Guest capacity" } },
      { value: "Halal", label: { id: "Pilihan hidangan", en: "Dish selection" } },
      { value: "Seafood", label: { id: "Menu spesialis", en: "Speciality menu" } },
    ],
  },

  /* ---------- Keunggulan Kami ---------- */
  highlights: {
    eyebrow: { id: "Keunggulan Kami", en: "Why Willem's" },
    title: { id: "Keunggulan Kami", en: "Our Strengths" },
    items: [
      {
        icon: "halal",
        title: { id: "Hidangan Halal", en: "Halal Dishes" },
        text: {
          id: "Menyediakan berbagai pilihan makanan halal untuk memberikan kenyamanan bagi pelanggan.",
          en: "A range of halal food options for the comfort of every guest.",
        },
      },
      {
        icon: "seafood",
        title: { id: "Spesialis Hidangan Seafood", en: "Seafood Specialities" },
        text: {
          id: "Menghadirkan beragam pilihan menu seafood dengan cita rasa yang menggugah selera.",
          en: "A variety of seafood dishes with flavours that awaken the appetite.",
        },
      },
      {
        icon: "space",
        title: { id: "Tempat yang Luas", en: "Spacious Venue" },
        text: {
          id: "Memiliki area restoran yang luas dengan kapasitas hingga 300 orang.",
          en: "A generous restaurant area with a capacity of up to 300 guests.",
        },
      },
      {
        icon: "events",
        title: { id: "Tempat untuk Berbagai Acara", en: "Venue for Every Occasion" },
        text: {
          id: "Cocok untuk acara keluarga, pertemuan perusahaan, rombongan wisata, perayaan ulang tahun, dan berbagai acara lainnya.",
          en: "Ideal for family gatherings, company meetings, tour groups, birthday celebrations and other events.",
        },
      },
      {
        icon: "cozy",
        title: { id: "Suasana Nyaman", en: "Comfortable Atmosphere" },
        text: {
          id: "Menghadirkan tempat bersantap yang nyaman untuk berbagai kalangan dan kebutuhan.",
          en: "A comfortable place to dine, for all walks of life and every need.",
        },
      },
    ],
  },

  /* ---------- Lebih dari sekadar restoran ---------- */
  closing: {
    title: { id: "Lebih dari Sekadar Restoran", en: "More Than Just a Restaurant" },
    paragraphs: [
      {
        id: "Bagi kami, pengalaman bersantap yang berkesan bukan hanya tentang makanan, tetapi juga tentang kenyamanan tempat, kualitas pelayanan, dan momen kebersamaan.",
        en: "For us, a memorable dining experience is not only about the food, but also about the comfort of the place, the quality of service and the moments shared together.",
      },
      {
        id: "Di Willem's, kami berkomitmen memberikan pengalaman kuliner yang menyenangkan melalui hidangan berkualitas, fasilitas yang memadai, serta pelayanan terbaik.",
        en: "At Willem's, we are committed to a delightful culinary experience through quality dishes, good facilities and the best service.",
      },
    ],
    signature: {
      id: "Willem's Resto, Cafe & Bar — Destinasi Kuliner Pilihan untuk Menikmati Hidangan, Kenyamanan, dan Kebersamaan di Samosir.",
      en: "Willem's Resto, Cafe & Bar — A Culinary Destination to Enjoy Great Food, Comfort and Togetherness in Samosir.",
    },
  },

  /* ---------- Video section ---------- */
  video: {
    title: { id: "Suasana Kami", en: "The Atmosphere" },
    subtitle: {
      id: "Rasakan suasana Willem's sebelum Anda datang.",
      en: "Feel the atmosphere of Willem's before you arrive.",
    },
    src: "", // TODO: contoh "/videos/willems.mp4" atau URL file video
    // Poster video diatur di config/images.js
  },

  /* ---------- Reservasi ---------- */
  reservation: {
    title: { id: "Reservasi Meja Anda", en: "Reserve Your Table" },
    subtitle: {
      id: "Isi formulir singkat berikut. Anda akan diarahkan ke WhatsApp untuk konfirmasi ketersediaan meja.",
      en: "Fill in the short form below. You will be redirected to WhatsApp to confirm table availability.",
    },
    maxGuests: 20,
  },
};

/** Nomor WA aman (hanya digit). */
export const waNumber = siteConfig.whatsapp.number.replace(/\D/g, "");

/** Apakah alamat/lokasi sudah diisi? */
export function hasLocation() {
  const { address, coordinates, mapsEmbedUrl } = siteConfig.location;
  return Boolean(
    mapsEmbedUrl ||
      address ||
      (coordinates && coordinates.lat != null && coordinates.lng != null)
  );
}

/** Query untuk Google Maps (koordinat diprioritaskan, lalu alamat). */
export function mapsQuery() {
  const { address, coordinates } = siteConfig.location;
  if (coordinates && coordinates.lat != null && coordinates.lng != null) {
    return `${coordinates.lat},${coordinates.lng}`;
  }
  return address || "";
}

export function mapsEmbedSrc() {
  const { mapsEmbedUrl } = siteConfig.location;
  if (mapsEmbedUrl) return mapsEmbedUrl;
  const q = mapsQuery();
  if (!q) return "";
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
}

export function mapsDirectionsHref() {
  const { mapsDirectionsUrl } = siteConfig.location;
  if (mapsDirectionsUrl) return mapsDirectionsUrl;
  const q = mapsQuery();
  if (!q) return "";
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
}
