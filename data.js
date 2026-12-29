// Telegram Bot proxy endpoint (keeps botToken & chatId hidden in Netlify Env Vars)
const TELEGRAM_CONFIG = {
  endpoint: "/.netlify/functions/send-telegram"
};

// Pre-connected B2B partner accounts activated in person by Sunlight Group dealers
const PARTNER_ACCOUNTS = {
  "SLG-MAG-042": {
    code: "SLG-MAG-042",
    name: "Baraka Market (Chilonzor)",
    type: "store",
    dealer: "Jasur Alimov",
    dealerPhone: "+998 90 123 45 67",
    nextVisit: "2027-01-15",
    region: "Toshkent, Chilonzor"
  },
  "SLG-RES-108": {
    code: "SLG-RES-108",
    name: "Rayhon Milliy Taomlar",
    type: "restaurant",
    dealer: "Sardor Karimov",
    dealerPhone: "+998 90 987 65 43",
    nextVisit: "2027-01-22",
    region: "Toshkent, Yunusobod"
  },
  "SLG-KAF-215": {
    code: "SLG-KAF-215",
    name: "Bon! Espresso Bar",
    type: "restaurant",
    dealer: "Sardor Karimov",
    dealerPhone: "+998 90 987 65 43",
    nextVisit: "2027-02-05",
    region: "Toshkent, Mirobod"
  }
};

// Wholesale product catalog (UZS)
const PRODUCTS = [
  {
    id: "slg-ww-72",
    category: "wet_wipes",
    image: "assets/products/antibacterial-72.webp",
    packInfo: { uz: "24 pachka × 72 dona", ru: "24 пачки × 72 шт", en: "24 packs × 72 pcs" },
    moq: 5,
    price: 185000,
    tierPrice: 172000,
    badge: { uz: "Xit savdo", ru: "Хит продаж", en: "Best Seller" },
    title: {
      uz: "Sunlight Antibakterial Vlajniy Salfetka (72 dona)",
      ru: "Влажные антибактериальные салфетки Sunlight (72 шт)",
      en: "Sunlight Antibacterial Wet Wipes (72 pcs)"
    },
    desc: {
      uz: "Spirtsiz, yumshoq mato, plastik qopqoqli. Do'konlar uchun eng tez sotiladigan format.",
      ru: "Без спирта, мягкий материал, с пластиковым клапаном. Самый ходовой формат для магазинов.",
      en: "Alcohol-free, soft nonwoven fabric with flip-top lid. Top-selling retail format."
    }
  },
  {
    id: "slg-ww-baby",
    category: "wet_wipes",
    image: "assets/products/infante-120.webp",
    packInfo: { uz: "18 pachka × 120 dona", ru: "18 пачек × 120 шт", en: "18 packs × 120 pcs" },
    moq: 5,
    price: 210000,
    tierPrice: 196000,
    badge: { uz: "0+ Baby", ru: "0+ Baby", en: "0+ Baby" },
    title: {
      uz: "Sunlight Baby Care Nam Salfetka (120 dona)",
      ru: "Детские влажные салфетки Sunlight Baby Care (120 шт)",
      en: "Sunlight Baby Care Wet Wipes (120 pcs)"
    },
    desc: {
      uz: "Moychechak va aloe ekstrakti bilan, gipoallergen. Supermarket va dorixonalar uchun.",
      ru: "С экстрактом ромашки и алоэ, гипоаллергенные. Для супермаркетов и аптек.",
      en: "With chamomile & aloe extract, hypoallergenic. Ideal for supermarkets & pharmacies."
    }
  },
  {
    id: "slg-ww-mini",
    category: "pocket",
    image: "assets/products/p7.png",
    packInfo: { uz: "60 pachka × 15 dona", ru: "60 пачек × 15 шт", en: "60 packs × 15 pcs" },
    moq: 10,
    price: 145000,
    tierPrice: 134000,
    badge: null,
    title: {
      uz: "Sunlight Pocket Mini Vlajniy Salfetka (15 dona)",
      ru: "Карманные влажные салфетки Sunlight Mini (15 шт)",
      en: "Sunlight Pocket Mini Wet Wipes (15 pcs)"
    },
    desc: {
      uz: "Kassa oldi zonasi uchun ixcham cho'ntak qadoq. Tez aylanuvchi tovar.",
      ru: "Компактная упаковка для прикассовой зоны. Высокая оборачиваемость.",
      en: "Compact checkout-counter format with high retail turnover."
    }
  },
  {
    id: "slg-tn-100",
    category: "table_napkins",
    image: "assets/products/p6.png",
    packInfo: { uz: "40 pachka × 100 dona", ru: "40 пачек × 100 шт", en: "40 packs × 100 pcs" },
    moq: 10,
    price: 160000,
    tierPrice: 148000,
    badge: { uz: "Optom narx", ru: "Опт цена", en: "Wholesale" },
    title: {
      uz: "Sunlight Klassik Stol Salfetkasi (24×24 sm, 100 dona)",
      ru: "Столовые салфетки Sunlight Классик (24×24 см, 100 шт)",
      en: "Sunlight Classic Table Napkins (24×24 cm, 100 pcs)"
    },
    desc: {
      uz: "100% sellyuloza, oq rang, 1-qatlam. Magazin va oshxonalar uchun kundalik talab.",
      ru: "100% целлюлоза, белые, 1-слойные. Повседневный спрос для магазинов и кафе.",
      en: "100% virgin cellulose, bright white, 1-ply. Daily essential for stores and eateries."
    }
  },
  {
    id: "slg-tn-prem",
    category: "table_napkins",
    image: "assets/products/table-collection.png",
    packInfo: { uz: "24 pachka × 200 dona", ru: "24 пачки × 200 шт", en: "24 packs × 200 pcs" },
    moq: 5,
    price: 240000,
    tierPrice: 225000,
    badge: { uz: "2-qatlam", ru: "2 слоя", en: "2-Ply" },
    title: {
      uz: "Sunlight Premium 2-Qatlam Stol Salfetkasi (200 dona)",
      ru: "Премиум 2-слойные салфетки Sunlight (200 шт)",
      en: "Sunlight Premium 2-Ply Table Napkins (200 pcs)"
    },
    desc: {
      uz: "Qalin va yumshoq 2-qatlamli salfetka (33×33 sm). Restoran va mehmonxonalar uchun.",
      ru: "Плотные и мягкие 2-слойные салфетки (33×33 см). Для ресторанов и отелей.",
      en: "Thick and soft 2-ply napkins (33×33 cm). Built for restaurants and hotels."
    }
  },
  {
    id: "slg-fc-150",
    category: "facial",
    image: "assets/products/facial-box.png",
    packInfo: { uz: "20 quti × 150 dona", ru: "20 коробок × 150 шт", en: "20 boxes × 150 pcs" },
    moq: 5,
    price: 225000,
    tierPrice: 210000,
    badge: null,
    title: {
      uz: "Sunlight Facial Box Quti Salfetka (150 dona)",
      ru: "Салфетки в коробке Sunlight Facial Box (150 шт)",
      en: "Sunlight Facial Tissue Box (150 pcs)"
    },
    desc: {
      uz: "Ofis, avtomobil va mehmonxona xonalari uchun qulay tortma quti.",
      ru: "Удобная коробка для офисов, авто и гостиничных номеров.",
      en: "Convenient pull-out box for offices, cars, and hotel rooms."
    }
  },
  {
    id: "slg-hr-zfold",
    category: "horeca",
    image: "assets/products/horeca-dispenser.png",
    packInfo: { uz: "20 pachka × 200 dona", ru: "20 пачек × 200 шт", en: "20 packs × 200 pcs" },
    moq: 5,
    price: 260000,
    tierPrice: 242000,
    badge: { uz: "HoReCa", ru: "HoReCa", en: "HoReCa" },
    title: {
      uz: "Sunlight HoReCa Dispenser Salfetka (Z-Fold, 200 dona)",
      ru: "Диспенсерные салфетки Sunlight HoReCa (Z-Fold, 200 шт)",
      en: "Sunlight HoReCa Dispenser Napkins (Z-Fold, 200 pcs)"
    },
    desc: {
      uz: "Kafe va fast-food stol dispenserlari uchun tejamkor bitta-bitta tortiladigan tizim.",
      ru: "Экономичная полистовая подача для настольных диспенсеров в кафе и фаст-фуде.",
      en: "Cost-saving one-at-a-time dispensing for cafe and QSR tabletop dispensers."
    }
  },
  {
    id: "slg-hr-single",
    category: "horeca",
    image: "assets/products/individual-pack.png",
    packInfo: { uz: "1 korobka × 1000 dona", ru: "1 коробка × 1000 шт", en: "1 box × 1000 pcs" },
    moq: 5,
    price: 195000,
    tierPrice: 180000,
    badge: { uz: "Shtuchniy", ru: "Штучная", en: "Individual" },
    title: {
      uz: "Sunlight Shtuchniy Restoran Salfetkasi (1000 dona)",
      ru: "Штучные ресторанные салфетки Sunlight (1000 шт)",
      en: "Sunlight Individual Wrapped Napkins (1000 pcs)"
    },
    desc: {
      uz: "Har biri alohida gigiyenik qadoqlangan nam salfetka. Restoran brendingi uchun ham mavjud.",
      ru: "Индивидуальная гигиеническая упаковка. Доступно нанесение вашего бренда.",
      en: "Individually wrapped hygienic wet wipes. Custom restaurant branding available."
    }
  },
  {
    id: "slg-lc-flowers",
    category: "laundry",
    image: "assets/products/sunlight-capsules-bahor.webp",
    packInfo: { uz: "12 quti × 30 kapsula", ru: "12 коробок × 30 капсул", en: "12 boxes × 30 capsules" },
    moq: 3,
    price: 420000,
    tierPrice: 390000,
    badge: { uz: "Bahor / 3v1", ru: "Bahor / 3в1", en: "Bahor / 3-in-1" },
    title: {
      uz: "Sunlight Bahor 3-in-1 Kir Yuvish Kapsulalari (30 dona)",
      ru: "Капсулы для стирки Sunlight Bahor 3в1 (30 шт)",
      en: "Sunlight Bahor 3-in-1 Laundry Capsules (30 pcs)"
    },
    desc: {
      uz: "Fasllar hiyoyati seriyasi: chuqur tozalash, konditsioner va antibakterial ta'sir. 15g × 30 kapsula.",
      ru: "Серия Времена года: глубокая очистка, кондиционер и антибактериальный эффект. 15г × 30 капсул.",
      en: "Seasons collection: deep clean, fabric softener, and antibacterial action. 15g × 30 capsules."
    }
  },
  {
    id: "slg-lc-color",
    category: "laundry",
    image: "assets/products/sunlight-capsules-yoz.webp",
    packInfo: { uz: "12 quti × 30 kapsula", ru: "12 коробок × 30 капсул", en: "12 boxes × 30 capsules" },
    moq: 3,
    price: 420000,
    tierPrice: 390000,
    badge: { uz: "Yoz / 3v1", ru: "Yoz / 3в1", en: "Yoz / 3-in-1" },
    title: {
      uz: "Sunlight Yoz 3-in-1 Kir Yuvish Kapsulalari (30 dona)",
      ru: "Капсулы для стирки Sunlight Yoz 3в1 (30 шт)",
      en: "Sunlight Yoz 3-in-1 Laundry Capsules (30 pcs)"
    },
    desc: {
      uz: "Yozgi gullar ifori bilan 3-in-1 kir yuvish kapsulalari: chuqur tozalash, yumshatish va uzoq saqlanadigan soflik.",
      ru: "Капсулы 3в1 с летним цветочным ароматом: глубокое очищение, кондиционер и длительная свежесть.",
      en: "Summer floral 3-in-1 laundry capsules: deep cleaning, conditioning, and long-lasting freshness."
    }
  },
  {
    id: "slg-ww-clean",
    category: "wet_wipes",
    image: "assets/products/sunlight-kitchen-wipes-40.webp",
    packInfo: { uz: "20 pachka × 40 dona", ru: "20 пачек × 40 шт", en: "20 packs × 40 pcs" },
    moq: 5,
    price: 235000,
    tierPrice: 218000,
    badge: { uz: "Oshxona XL", ru: "Для кухни XL", en: "Kitchen XL" },
    title: {
      uz: "Sunlight Oshxona Uchun Abraziv Nam Salfetka (XL, 40 dona)",
      ru: "Абразивные влажные салфетки Sunlight для кухни (XL, 40 шт)",
      en: "Sunlight Abrasive Kitchen Cleaning Wipes (XL, 40 pcs)"
    },
    desc: {
      uz: "250×200 mm XL o'lcham, tirnamasdan gaz plita, kafel, rakovina va vityajkadagi yog'ni ketkazadi.",
      ru: "XL размер 250×200 мм: удаляют жир с плиты, кафеля, раковины и вытяжки, не оставляя царапин.",
      en: "XL 250×200 mm size: removes tough grease from stoves, tiles, sinks, and hoods without scratching."
    }
  },
  {
    id: "slg-ww-aloe",
    category: "wet_wipes",
    image: "assets/products/antibacterial-72.webp",
    packInfo: { uz: "24 pachka × 100 dona", ru: "24 пачки × 100 шт", en: "24 packs × 100 pcs" },
    moq: 5,
    price: 205000,
    tierPrice: 190000,
    badge: { uz: "Aloe Vera", ru: "Алоэ Вера", en: "Aloe Vera" },
    title: {
      uz: "Sunlight Sensitive Aloe Vera Vlajniy Salfetka (100 dona)",
      ru: "Влажные салфетки Sunlight Sensitive Алоэ Вера (100 шт)",
      en: "Sunlight Sensitive Aloe Vera Wet Wipes (100 pcs)"
    },
    desc: {
      uz: "Tabiiy aloe ekstrakti bilan terini yumshatuvchi kundalik nam salfetka. Katta oilaviy qadoq.",
      ru: "Мягкие салфетки с натуральным экстрактом алоэ для всей семьи. Увеличенная упаковка.",
      en: "Gentle daily wipes enriched with natural aloe extract. Large family-size pack."
    }
  },
  {
    id: "slg-hh-kitchen",
    category: "household",
    image: "assets/products/sunlight-kitchen-towel.webp",
    packInfo: { uz: "16 pachka × 2 rulon", ru: "16 упаковок × 2 рулона", en: "16 packs × 2 rolls" },
    moq: 5,
    price: 245000,
    tierPrice: 228000,
    badge: { uz: "3-qatlam", ru: "3 слоя", en: "3-Ply" },
    title: {
      uz: "Sunlight Premium Comfort Qog'oz Sochiq (3-qatlam, 2 rulon)",
      ru: "Бумажные полотенца Sunlight Premium Comfort (3 слоя, 2 рулона)",
      en: "Sunlight Premium Comfort Paper Towels (3-Ply, 2 rolls)"
    },
    desc: {
      uz: "100% tabiiy sellyuloza, hidsiz, namlik va yog'ni tez shimuvchi mustahkam 3-qatlamli oshxona rulonlari.",
      ru: "100% натуральная целлюлоза без аромата, прочные 3-слойные рулоны с высокой впитываемостью.",
      en: "100% pure cellulose, unscented, strong 3-ply absorbent kitchen paper towel rolls."
    }
  },
  {
    id: "slg-hh-tp",
    category: "household",
    image: "assets/products/sunlight-toilet-paper-3ply-8.webp",
    packInfo: { uz: "10 pachka × 8 rulon", ru: "10 упаковок × 8 рулонов", en: "10 packs × 8 rolls" },
    moq: 5,
    price: 280000,
    tierPrice: 260000,
    badge: { uz: "3-qatlam", ru: "3 слоя", en: "3-Ply" },
    title: {
      uz: "Sunlight Premium Comfort 3-Qatlam Tualet Qog'ozi (8 rulon)",
      ru: "Туалетная бумага Sunlight Premium Comfort 3 слоя (8 рулонов)",
      en: "Sunlight Premium Comfort 3-Ply Toilet Paper (8 rolls)"
    },
    desc: {
      uz: "100% tabiiy sellyuloza, atirgul iforli o'ta yumshoq 3-qatlamli tualet qog'ozi (8 rulon).",
      ru: "Ультрамягкая 3-слойная туалетная бумага с ароматом розы из 100% натуральной целлюлозы (8 рулонов).",
      en: "Ultra-soft 3-ply rose-scented toilet paper made from 100% pure cellulose (8 rolls)."
    }
  },
  {
    id: "slg-hh-floss",
    category: "household",
    image: "assets/products/sunlight-floss-stick.jpg",
    packInfo: { uz: "24 quti × 50 dona", ru: "24 коробки × 50 шт", en: "24 boxes × 50 pcs" },
    moq: 5,
    price: 290000,
    tierPrice: 268000,
    badge: { uz: "2v1 Flosser", ru: "2в1 Флоссер", en: "2-in-1 Flosser" },
    title: {
      uz: "Sunlight Dental Floss Stick — Tayoqchali Tish Ipi (50 dona)",
      ru: "Зубная нить-флоссер Sunlight Dental Floss Stick (50 шт)",
      en: "Sunlight Dental Floss Stick — 2-in-1 Flossers (50 pcs)"
    },
    desc: {
      uz: "2-in-1 tish ipi va tish kovlagich (flosser), mustahkam ip va ixcham quti. Do'kon, dorixona va restoranlar uchun.",
      ru: "Зубная нить на палочке с зубочисткой 2в1, прочная нить в удобном боксе. Для магазинов, аптек и HoReCa.",
      en: "2-in-1 dental floss pick & toothpick in a compact dispenser box. Great for retail, pharmacies, and HoReCa."
    }
  }
];
