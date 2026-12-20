/**
 * Membuat PDF menu bergaya hitam & gold dari data di config/menu.js.
 * Jalankan: npm run generate:pdf
 * Output  : public/menu/Willems-Resto-Menu-ID.pdf  dan  Willems-Resto-Menu-EN.pdf
 */
import { createWriteStream, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Muat config ESM tanpa bergantung pada "type": "module"
async function loadModule(rel) {
  const code = readFileSync(join(root, rel), "utf8");
  const url = "data:text/javascript;base64," + Buffer.from(code).toString("base64");
  return import(url);
}

const { menuCategories, menuItems } = await loadModule("config/menu.js");

const INK = "#0B0B0B";
const CHARCOAL = "#171717";
const GOLD = "#F9B764";
const IVORY = "#F5F1E8";
const MUTE = "#A5A5A5";

const rp = (v) => "Rp " + Number(v).toLocaleString("id-ID");

const outDir = join(root, "public", "menu");
mkdirSync(outDir, { recursive: true });

const FOOTNOTE = {
  id: "Harga dalam Rupiah. Harga dapat berubah sewaktu-waktu.",
  en: "Prices in Indonesian Rupiah. Prices are subject to change.",
};
const tr = (v, lang) => (v && typeof v === "object" ? v[lang] : v);

for (const lang of ["id", "en"]) {
const outFile = join(outDir, `Willems-Resto-Menu-${lang.toUpperCase()}.pdf`);

const doc = new PDFDocument({
  size: "A4",
  margin: 0,
  info: {
    Title: "Willem's Resto, Cafe & Bar — Menu",
    Author: "Willem's Resto, Cafe & Bar",
  },
});
doc.pipe(createWriteStream(outFile));

const W = doc.page.width;
const H = doc.page.height;
const M = 60;

function background() {
  doc.rect(0, 0, W, H).fill(INK);
  doc.lineWidth(0.6).strokeColor(GOLD).strokeOpacity(0.5)
    .rect(24, 24, W - 48, H - 48).stroke();
  doc.strokeOpacity(1);
}

function centered(text, y, opts) {
  doc.text(text, 0, y, { width: W, align: "center", ...opts });
}

function goldRule(y, len = 50) {
  doc.lineWidth(0.8).strokeColor(GOLD)
    .moveTo(W / 2 - len / 2, y).lineTo(W / 2 + len / 2, y).stroke();
}

/* ---------- Cover ---------- */
background();
doc.fillColor(GOLD).font("Helvetica").fontSize(9);
centered("R E S T O   ·   C A F E   ·   B A R", 250, { characterSpacing: 2 });
doc.fillColor(IVORY).font("Times-Roman").fontSize(54);
centered("Willem's", 285);
doc.fillColor(GOLD).font("Times-Italic").fontSize(20);
centered("Resto, Cafe & Bar", 350);
goldRule(400, 70);
doc.fillColor(IVORY).font("Helvetica").fontSize(11);
centered("M E N U", 430, { characterSpacing: 3 });
doc.fillColor(MUTE).font("Helvetica").fontSize(8);
centered("© 2026 Willem's Resto, Cafe & Bar", H - 70);

/* ---------- Category pages ---------- */
for (const cat of menuCategories) {
  const items = menuItems.filter((i) => i.category === cat.id);
  if (!items.length) continue;

  doc.addPage();
  background();

  doc.fillColor(GOLD).font("Helvetica").fontSize(8);
  centered("W I L L E M ' S   R E S T O   C A F E   &   B A R", 60, { characterSpacing: 1.5 });
  doc.fillColor(IVORY).font("Times-Roman").fontSize(34);
  centered(tr(cat.label, lang), 100);
  goldRule(152, 50);

  let y = 190;
  for (const item of items) {
    doc.fillColor(IVORY).font("Times-Roman").fontSize(17);
    doc.text(tr(item.name, lang), M + 10, y, { width: W - M * 2 - 120, lineBreak: false });
    doc.fillColor(GOLD).font("Helvetica").fontSize(11);
    doc.text(rp(item.price), W - M - 110, y + 4, { width: 100, align: "right", lineBreak: false });

    doc.fillColor(MUTE).font("Helvetica").fontSize(9);
    doc.text(tr(item.description, lang), M + 10, y + 26, { width: W - M * 2 - 20, lineGap: 3 });

    y += 90;
    doc.lineWidth(0.4).strokeColor(CHARCOAL).strokeOpacity(1)
      .moveTo(M + 10, y - 16).lineTo(W - M - 10, y - 16).stroke();
  }

  doc.fillColor(MUTE).font("Helvetica").fontSize(7.5);
  centered(FOOTNOTE[lang], H - 70);
}

doc.end();
console.log("PDF menu dibuat:", outFile);
}
