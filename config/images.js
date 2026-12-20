/**
 * ============================================================
 *  SEMUA FOTO WEBSITE — SATU TEMPAT
 * ============================================================
 *  Semua gambar yang tampil di website didaftar di file ini.
 *  Semua file fisiknya ada di folder:   public/images/
 *
 *    public/images/
 *    ├── hero/       hero.jpg                    ← banner utama (16:9, min 1920×1080)
 *    ├── about/      about-main.jpg              ← foto besar About (4:5, min 1200×1500)
 *    │               about-secondary.jpg         ← foto kecil About (1:1, min 900×900)
 *    ├── menu/       <id-menu>.jpg               ← foto tiap menu (4:3, min 1200×900)
 *    ├── gallery/    gallery-01.jpg … 09.jpg     ← galeri (lihat rasio di config/gallery.js)
 *    └── video/      video-poster.jpg            ← thumbnail video (16:9, min 1600×900)
 *
 *  CARA MENGGANTI FOTO
 *  1) Termudah: timpa file di folder di atas dengan foto Anda,
 *     pakai NAMA DAN EKSTENSI YANG SAMA (.jpg).
 *  2) Pakai format lain (webp/png) atau nama lain: ubah path di bawah.
 *  3) Pakai foto dari CDN/URL luar: tulis URL penuhnya di sini, lalu daftarkan
 *     domainnya di `images.remotePatterns` pada next.config.js.
 *
 *  Tips: gunakan JPG/WebP, ≤ 500 KB per foto tidak wajib —
 *  Next.js mengompres & mengubah ukuran otomatis.
 *
 *  Untuk melihat nama file di setiap foto saat pengembangan, buka website
 *  dengan tambahan  ?slots=1  di URL (contoh: http://localhost:3000/?slots=1).
 */

const dir = "/images";

export const images = {
  /** Banner utama (juga dipakai sebagai gambar share/Open Graph) */
  hero: `${dir}/hero/hero.jpg`,

  /** Bagian About Us */
  about: {
    main: `${dir}/about/about-main.jpg`,
    secondary: `${dir}/about/about-secondary.jpg`,
  },

  /** Thumbnail video */
  videoPoster: `${dir}/video/video-poster.jpg`,

  /** Foto menu — kunci = `id` item di config/menu.js */
  menu: {
    "app-1": `${dir}/menu/app-1.jpg`,
    "app-2": `${dir}/menu/app-2.jpg`,
    "app-3": `${dir}/menu/app-3.jpg`,
    "main-1": `${dir}/menu/main-1.jpg`,
    "main-2": `${dir}/menu/main-2.jpg`,
    "main-3": `${dir}/menu/main-3.jpg`,
    "des-1": `${dir}/menu/des-1.jpg`,
    "des-2": `${dir}/menu/des-2.jpg`,
    "des-3": `${dir}/menu/des-3.jpg`,
    "bev-1": `${dir}/menu/bev-1.jpg`,
    "bev-2": `${dir}/menu/bev-2.jpg`,
    "bev-3": `${dir}/menu/bev-3.jpg`,
    "cof-1": `${dir}/menu/cof-1.jpg`,
    "cof-2": `${dir}/menu/cof-2.jpg`,
    "cof-3": `${dir}/menu/cof-3.jpg`,
    "sig-1": `${dir}/menu/sig-1.jpg`,
    "sig-2": `${dir}/menu/sig-2.jpg`,
    "sig-3": `${dir}/menu/sig-3.jpg`,
  },

  /** Galeri — kunci = `id` item di config/gallery.js */
  gallery: {
    g1: `${dir}/gallery/gallery-01.jpg`,
    g2: `${dir}/gallery/gallery-02.jpg`,
    g3: `${dir}/gallery/gallery-03.jpg`,
    g4: `${dir}/gallery/gallery-04.jpg`,
    g5: `${dir}/gallery/gallery-05.jpg`,
    g6: `${dir}/gallery/gallery-06.jpg`,
    g7: `${dir}/gallery/gallery-07.jpg`,
    g8: `${dir}/gallery/gallery-08.jpg`,
    g9: `${dir}/gallery/gallery-09.jpg`,
  },
};
