/**
 * ============================================================
 *  DATA MENU — edit di sini untuk memperbarui menu website
 * ============================================================
 *  Setiap item:
 *    id          : unik, tanpa spasi (juga kunci foto di config/images.js)
 *    category    : salah satu id di `menuCategories`
 *    name        : nama menu  — string, atau { id, en } bila berbeda
 *    description : deskripsi  — { id: "...", en: "..." }
 *    price       : angka Rupiah (contoh 45000) → tampil "Rp 45.000"
 *    badge       : (opsional) label sorotan:
 *                    "signature" → label emas "Signature"
 *                    "chef"      → label "Chef's Recommendation / Pilihan Chef"
 *
 *  Foto menu diatur di config/images.js (images.menu[id]).
 *
 *  Setelah mengubah data menu, jalankan `npm run generate:pdf`
 *  agar PDF menu (ID & EN) ikut diperbarui. Atau timpa file di
 *  /public/menu/ dengan PDF buatan desainer.
 *
 *  CATATAN: Semua item di bawah adalah CONTOH. Ganti nama, deskripsi,
 *  dan harga sesuai menu asli Willem's. (File ini sengaja tidak meng-import
 *  apa pun agar bisa dibaca skrip pembuat PDF.)
 */

export const menuCategories = [
  { id: "appetizers", label: { id: "Hidangan Pembuka", en: "Appetizers" } },
  { id: "main-course", label: { id: "Hidangan Utama", en: "Main Course" } },
  { id: "dessert", label: { id: "Hidangan Penutup", en: "Dessert" } },
  { id: "beverages", label: { id: "Minuman", en: "Beverages" } },
  { id: "coffee", label: { id: "Kopi", en: "Coffee" } },
  { id: "signature-drinks", label: { id: "Signature Drinks", en: "Signature Drinks" } },
];

export const menuItems = [
  /* ---------- Appetizers ---------- */
  {
    id: "app-1",
    category: "appetizers",
    name: { id: "Calamari Goreng Renyah", en: "Crispy Calamari" },
    description: {
      id: "Cumi tepung renyah dengan saus aioli lemon dan irisan jeruk.",
      en: "Golden crispy squid served with lemon aioli and fresh citrus.",
    },
    price: 45000,
  },
  {
    id: "app-2",
    category: "appetizers",
    name: "Beef Carpaccio",
    description: {
      id: "Irisan tipis daging sapi, rucola, parmesan, caper, dan minyak zaitun.",
      en: "Thinly sliced beef with rocket, parmesan, capers and olive oil.",
    },
    price: 52000,
    badge: "chef",
  },
  {
    id: "app-3",
    category: "appetizers",
    name: { id: "Burrata & Tomat Heirloom", en: "Burrata & Heirloom Tomato" },
    description: {
      id: "Keju burrata krimi, tomat segar, basil, dan balsamic glaze.",
      en: "Creamy burrata, ripe tomatoes, basil and balsamic glaze.",
    },
    price: 48000,
  },

  /* ---------- Main Course ---------- */
  {
    id: "main-1",
    category: "main-course",
    name: "Grilled Ribeye Steak",
    description: {
      id: "Ribeye panggang dengan saus lada hitam, kentang tumbuk, dan sayuran musiman.",
      en: "Grilled ribeye with black pepper sauce, mashed potato and seasonal vegetables.",
    },
    price: 98000,
    badge: "signature",
  },
  {
    id: "main-2",
    category: "main-course",
    name: { id: "Salmon Panggang", en: "Pan-Seared Salmon" },
    description: {
      id: "Salmon kulit renyah dengan saus lemon butter dan asparagus.",
      en: "Crisp-skinned salmon with lemon butter sauce and asparagus.",
    },
    price: 112000,
  },
  {
    id: "main-3",
    category: "main-course",
    name: { id: "Risotto Jamur Truffle", en: "Truffle Mushroom Risotto" },
    description: {
      id: "Risotto krimi dengan jamur pilihan, parmesan, dan minyak truffle.",
      en: "Creamy risotto with wild mushrooms, parmesan and truffle oil.",
    },
    price: 86000,
    badge: "chef",
  },

  /* ---------- Dessert ---------- */
  {
    id: "des-1",
    category: "dessert",
    name: "Dark Chocolate Fondant",
    description: {
      id: "Kue cokelat hangat dengan inti lumer dan es krim vanila.",
      en: "Warm chocolate cake with a molten centre and vanilla ice cream.",
    },
    price: 42000,
    badge: "signature",
  },
  {
    id: "des-2",
    category: "dessert",
    name: "Crème Brûlée",
    description: {
      id: "Custard vanila klasik dengan lapisan karamel renyah.",
      en: "Classic vanilla custard beneath a crisp caramelised crust.",
    },
    price: 46000,
  },
  {
    id: "des-3",
    category: "dessert",
    name: "Tiramisu",
    description: {
      id: "Lapisan mascarpone dan biskuit kopi dengan taburan kakao.",
      en: "Layers of mascarpone and coffee-soaked sponge dusted with cocoa.",
    },
    price: 39000,
  },

  /* ---------- Beverages ---------- */
  {
    id: "bev-1",
    category: "beverages",
    name: { id: "Lemon Mint Segar", en: "Fresh Lemon Mint" },
    description: {
      id: "Perasan lemon, daun mint, dan soda yang menyegarkan.",
      en: "Fresh lemon, mint leaves and soda — crisp and refreshing.",
    },
    price: 28000,
  },
  {
    id: "bev-2",
    category: "beverages",
    name: { id: "Teh Leci Dingin", en: "Iced Lychee Tea" },
    description: {
      id: "Teh dingin beraroma bunga dengan buah leci.",
      en: "Chilled floral tea with sweet lychee.",
    },
    price: 32000,
  },
  {
    id: "bev-3",
    category: "beverages",
    name: { id: "Soda Beri", en: "Sparkling Berry Soda" },
    description: {
      id: "Campuran beri segar, sirup buatan sendiri, dan soda.",
      en: "Fresh berries, house-made syrup and sparkling soda.",
    },
    price: 35000,
  },

  /* ---------- Coffee ---------- */
  {
    id: "cof-1",
    category: "coffee",
    name: "Signature Espresso",
    description: {
      id: "Espresso pekat dari biji pilihan dengan crema tebal.",
      en: "Bold espresso from selected beans with a rich crema.",
    },
    price: 30000,
  },
  {
    id: "cof-2",
    category: "coffee",
    name: { id: "Es Kopi Susu Gula Aren", en: "Palm Sugar Iced Latte" },
    description: {
      id: "Kopi susu dingin dengan gula aren yang legit.",
      en: "Iced milk coffee sweetened with fragrant palm sugar.",
    },
    price: 34000,
    badge: "chef",
  },
  {
    id: "cof-3",
    category: "coffee",
    name: "Caffè Latte",
    description: {
      id: "Espresso dengan susu steam yang lembut dan latte art.",
      en: "Espresso with silky steamed milk and latte art.",
    },
    price: 36000,
  },

  /* ---------- Signature Drinks ---------- */
  {
    id: "sig-1",
    category: "signature-drinks",
    name: "Willem's Gold Fashioned",
    description: {
      id: "Racikan whisky, sirup madu, dan bitters dengan sentuhan kulit jeruk.",
      en: "Whisky, honey syrup and bitters finished with orange zest.",
    },
    price: 62000,
    badge: "signature",
  },
  {
    id: "sig-2",
    category: "signature-drinks",
    name: "Smoked Negroni",
    description: {
      id: "Gin, vermouth, dan bitter disajikan dengan aroma asap kayu.",
      en: "Gin, vermouth and bitter served with a whisper of wood smoke.",
    },
    price: 68000,
  },
  {
    id: "sig-3",
    category: "signature-drinks",
    name: "Velvet Espresso Martini",
    description: {
      id: "Vodka, espresso, dan likeur kopi dengan busa lembut.",
      en: "Vodka, espresso and coffee liqueur topped with a velvety foam.",
    },
    price: 72000,
    badge: "chef",
  },
];

/** Format harga Rupiah: 45000 -> "Rp 45.000" */
export function formatPrice(value) {
  if (typeof value !== "number") return value;
  return "Rp " + value.toLocaleString("id-ID");
}
