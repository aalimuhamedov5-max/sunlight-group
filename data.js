// Telegram Bot configuration (insert your @BotFather token and group Chat ID)
const TELEGRAM_CONFIG = {
  botToken: "", // e.g. "123456789:ABCdefGHIjklMNOpqrsTUVwxyz"
  chatId: ""    // e.g. "-1001234567890"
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
  }
];
