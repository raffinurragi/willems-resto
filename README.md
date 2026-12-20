# Willem's Resto Cafe & Bar — Website

Next.js 14 (App Router) · Tailwind CSS · Lucide Icons · Framer Motion.
Tema: Deep Black `#0B0B0B`, Charcoal `#171717`, Gold brand `#F9B764` (sesuai formulir klien), Warm White `#F5F1E8`, Soft Gray `#A5A5A5`.
Font (self-hosted): Cormorant Garamond (heading) + Montserrat (body).

## Data dari formulir klien (sudah dimasukkan)
Nama brand, tagline *Willem's for Lake Toba*, About, Keunggulan, alamat, Google Maps, WhatsApp, email, Instagram, jam buka → `config/site.js`.
Fitur: bilingual, reservasi, tombol WhatsApp melayang (pesan otomatis), pencarian menu, schema.org SEO.
**Google Analytics:** buat `.env.local` berisi `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`. Search Console diverifikasi setelah domain aktif.
Belum ada di formulir (sengaja tidak diisi): logo, visi/misi, portofolio, testimoni, tim, domain.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Semua konten diedit di folder `config/`

| File | Isi |
|---|---|
| `config/images.js` | **SEMUA FOTO** (hero, about, menu, galeri, thumbnail video) — satu tempat |
| `config/site.js` | Nama, **nomor WhatsApp**, Instagram, **alamat & Google Maps**, jam buka, teks hero & About (ID/EN) |
| `config/menu.js` | Kategori & item menu: nama, deskripsi (ID/EN), harga, label `signature` / `chef` |
| `config/gallery.js` | Kategori, rasio, dan teks alt galeri (ID/EN) |
| `config/i18n.js` | Semua teks antarmuka (tombol, judul, form, pesan WhatsApp) ID & EN |

### Bilingual (ID / EN)
Tombol **ID | EN** ada di navbar (desktop & mobile). Pilihan disimpan di browser; kunjungan pertama mengikuti bahasa browser.
Teks konten ditulis `{ id: "...", en: "..." }`; teks UI ada di `config/i18n.js`. Pesan WhatsApp reservasi mengikuti bahasa yang dipilih.

### Mengganti foto
Semua file ada di `public/images/` (hero/, about/, menu/, gallery/, video/).
1. **Termudah:** timpa file dengan foto Anda, **nama & ekstensi sama (.jpg)**.
2. Format/nama lain: ubah path di `config/images.js`.
3. Foto dari URL luar: tulis URL di `config/images.js` + daftarkan domain di `next.config.js` (`remotePatterns`).
4. Buka `http://localhost:3000/?slots=1` untuk menampilkan nama file di setiap foto.

Ukuran ideal: hero 1920×1080 · about-main 1200×1500 · about-secondary 900×900 · menu 1200×900 · video-poster 1600×900 · galeri sesuai `ratio` (portrait 3:4, landscape 4:3, square 1:1).
**Gambar saat ini adalah ilustrasi placeholder, bukan foto asli — ganti dengan foto Anda.**

### Menu & PDF
1. Edit `config/menu.js` (item contoh, ganti dengan menu asli).
2. `npm run generate:pdf` → membuat `public/menu/Willems-Resto-Menu-ID.pdf` dan `-EN.pdf`. Atau timpa kedua file itu dengan PDF desainer.

### Video
Hero: `public/videos/hero.mp4` + `hero.videoSrc`. Section video: `video.src` di `config/site.js`.

### 5. Domain & SEO
Ganti `siteConfig.url` dengan domain asli. Metadata, Open Graph, dan JSON-LD *Restaurant* sudah disiapkan.

## Struktur
```
app/            layout, page, globals.css
components/     Navbar, Hero, About, Menu, Gallery, Lightbox, VideoSection,
                ReservationModal/Provider, Location, Footer, Reveal, SectionHeading
config/         site · menu · gallery · images · i18n   ← edit di sini
lib/whatsapp.js pembuat pesan & URL WhatsApp
scripts/        generate-menu-pdf.mjs
public/         images · menu (PDF) · favicon
```

## Deploy
Cocok untuk Vercel (`vercel`) atau hosting Node apa pun (`npm run build && npm start`).
