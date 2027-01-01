export type CountryCode = "IN" | "AE" | "MV" | "TH" | "MU" | "ID";
export type CurrencyCode = "INR" | "AED" | "MVR" | "THB" | "MUR" | "IDR";
export type LangCode = "en" | "hi" | "ar" | "th" | "fr" | "id";

export type CurrencyMeta = {
  code: CurrencyCode;
  symbol: string;
  label: string;
  /** Indicative units of this currency per 1 INR. */
  rate: number;
  decimals: number;
  numberLocale: string;
};

/** Indicative desk rates — catalogue prices are held in INR and converted for display. */
export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  INR: { code: "INR", symbol: "₹", label: "Indian Rupee", rate: 1, decimals: 0, numberLocale: "en-IN" },
  AED: { code: "AED", symbol: "AED", label: "UAE Dirham", rate: 0.0437, decimals: 0, numberLocale: "en-AE" },
  MVR: { code: "MVR", symbol: "MVR", label: "Maldivian Rufiyaa", rate: 0.183, decimals: 0, numberLocale: "en-MV" },
  THB: { code: "THB", symbol: "฿", label: "Thai Baht", rate: 0.384, decimals: 0, numberLocale: "en-TH" },
  MUR: { code: "MUR", symbol: "MUR", label: "Mauritian Rupee", rate: 0.546, decimals: 0, numberLocale: "en-MU" },
  IDR: { code: "IDR", symbol: "Rp", label: "Indonesian Rupiah", rate: 189, decimals: 0, numberLocale: "id-ID" },
};

export const CURRENCY_ORDER: CurrencyCode[] = ["INR", "AED", "MVR", "THB", "MUR", "IDR"];

export type LanguageMeta = {
  code: LangCode;
  label: string;
  native: string;
  dir: "ltr" | "rtl";
};

export const LANGUAGES: Record<LangCode, LanguageMeta> = {
  en: { code: "en", label: "English", native: "English", dir: "ltr" },
  hi: { code: "hi", label: "Hindi", native: "हिन्दी", dir: "ltr" },
  ar: { code: "ar", label: "Arabic", native: "العربية", dir: "rtl" },
  th: { code: "th", label: "Thai", native: "ไทย", dir: "ltr" },
  fr: { code: "fr", label: "French", native: "Français", dir: "ltr" },
  id: { code: "id", label: "Indonesian", native: "Bahasa Indonesia", dir: "ltr" },
};

export const LANGUAGE_ORDER: LangCode[] = ["en", "hi", "ar", "th", "fr", "id"];

export type CountryMeta = {
  code: CountryCode;
  name: string;
  currency: CurrencyCode;
  lang: LangCode;
  dial: string;
};

/** The markets RoseWood Holidays serves — used for automatic currency + language detection. */
export const COUNTRIES: Record<CountryCode, CountryMeta> = {
  IN: { code: "IN", name: "India", currency: "INR", lang: "en", dial: "+91" },
  AE: { code: "AE", name: "United Arab Emirates", currency: "AED", lang: "ar", dial: "+971" },
  MV: { code: "MV", name: "Maldives", currency: "MVR", lang: "en", dial: "+960" },
  TH: { code: "TH", name: "Thailand", currency: "THB", lang: "th", dial: "+66" },
  MU: { code: "MU", name: "Mauritius", currency: "MUR", lang: "fr", dial: "+230" },
  ID: { code: "ID", name: "Indonesia", currency: "IDR", lang: "id", dial: "+62" },
};

export const COUNTRY_ORDER: CountryCode[] = ["IN", "AE", "MV", "TH", "MU", "ID"];

const TIMEZONE_COUNTRY: Record<string, CountryCode> = {
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE",
  "Indian/Maldives": "MV",
  "Asia/Bangkok": "TH",
  "Indian/Mauritius": "MU",
  "Asia/Jakarta": "ID",
  "Asia/Makassar": "ID",
  "Asia/Jayapura": "ID",
  "Asia/Pontianak": "ID",
};

const LOCALE_LANGUAGE: Record<string, LangCode> = {
  hi: "hi",
  ar: "ar",
  th: "th",
  fr: "fr",
  id: "id",
  in: "id",
};

export function isCountryCode(value: unknown): value is CountryCode {
  return typeof value === "string" && value in COUNTRIES;
}

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && value in CURRENCIES;
}

export function isLangCode(value: unknown): value is LangCode {
  return typeof value === "string" && value in LANGUAGES;
}

/** Best-effort country guess for visitors the edge did not geo-locate. */
export function detectCountryFromBrowser(): CountryCode {
  if (typeof window === "undefined") return "IN";
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const byZone = zone ? TIMEZONE_COUNTRY[zone] : undefined;
    if (byZone) return byZone;
  } catch {
    // ignore
  }
  try {
    const region = new Intl.Locale(navigator.language).region;
    if (isCountryCode(region)) return region;
  } catch {
    // ignore
  }
  return "IN";
}

export function detectLanguageFromBrowser(fallback: LangCode = "en"): LangCode {
  if (typeof navigator === "undefined") return fallback;
  const base = navigator.language?.split("-")[0]?.toLowerCase() ?? "";
  return LOCALE_LANGUAGE[base] ?? fallback;
}

export function formatMoney(amountInr: number, currency: CurrencyCode): string {
  const meta = CURRENCIES[currency];
  const value = amountInr * meta.rate;
  try {
    return new Intl.NumberFormat(meta.numberLocale, {
      style: "currency",
      currency: meta.code,
      maximumFractionDigits: meta.decimals,
      minimumFractionDigits: meta.decimals,
    }).format(value);
  } catch {
    return `${meta.symbol} ${Math.round(value).toLocaleString("en-US")}`;
  }
}

/* ------------------------------------------------------------------ */
/* Copy                                                                */
/* ------------------------------------------------------------------ */

const en = {
  "nav.home": "Home",
  "nav.hotels": "Hotels",
  "nav.packages": "Holiday Packages",
  "nav.experiences": "Experiences",
  "nav.cruises": "Cruises",
  "nav.services": "Services",
  "nav.contact": "Contact",
  "cta.plan": "Plan a trip",
  "cta.designer": "Talk to a designer",
  "cta.explore": "Explore",
  "cta.viewAll": "View all",
  "cta.click": "Ask for options",
  "hero.eyebrow": "Private travel atelier · Est. 2014",
  "hero.label": "Destinations",
  "hero.prev": "Previous destination",
  "hero.next": "Next destination",
  "hero.hint": "Swipe to travel",
  "search.tab.stays": "Stays",
  "search.tab.holidays": "Holidays",
  "search.tab.events": "Events",
  "search.tab.transfers": "Transfers",
  "search.tab.cruises": "Cruises",
  "search.tab.visa": "Visa",
  "search.destination": "Destination",
  "search.date": "Preferred date",
  "search.button": "Search",
  "search.note": "No payment now — every enquiry is confirmed by a RoseWood travel designer within 24 hours.",
  "section.std": "The RoseWood standard",
  "section.destinations": "Where you'll wake up",
  "section.hotels": "Destination-wise hotel collection",
  "section.tours": "Tours & activities",
  "section.transfers": "Seamless arrivals",
  "section.packages": "Holiday packages",
  "section.cruises": "Ocean & river sailings",
  "section.why": "Why RoseWood",
  "section.reviews": "Guest reviews",
  "section.inquiry": "Plan with our desk",
  "section.events": "VIP events & sporting access",
  "footer.explore": "Explore",
  "footer.services": "Services",
  "footer.contact": "Talk to us",
  "footer.legal": "Legal",
  "locale.currency": "Currency",
  "locale.language": "Language",
  "locale.region": "Region",
  "locale.auto": "Auto-detected",
  "tab.home": "Home",
  "tab.hotels": "Hotels",
  "tab.packages": "Packages",
  "tab.trips": "My Trips",
  "tab.more": "More",
} as const;

export type CopyKey = keyof typeof en;

type Dictionary = Record<CopyKey, string>;

const hi: Partial<Dictionary> = {
  "nav.home": "होम",
  "nav.hotels": "होटल",
  "nav.packages": "हॉलिडे पैकेज",
  "nav.experiences": "अनुभव",
  "nav.cruises": "क्रूज़",
  "nav.services": "सेवाएँ",
  "nav.contact": "संपर्क",
  "cta.plan": "यात्रा प्लान करें",
  "cta.designer": "डिज़ाइनर से बात करें",
  "cta.explore": "देखें",
  "cta.viewAll": "सभी देखें",
  "cta.click": "विकल्प पूछें",
  "hero.eyebrow": "निजी ट्रैवल एटेलियर · स्थापित 2014",
  "hero.label": "गंतव्य",
  "hero.prev": "पिछला गंतव्य",
  "hero.next": "अगला गंतव्य",
  "hero.hint": "स्वाइप करके देखें",
  "search.tab.stays": "होटल",
  "search.tab.holidays": "छुट्टियाँ",
  "search.tab.events": "इवेंट",
  "search.tab.transfers": "ट्रांसफर",
  "search.tab.cruises": "क्रूज़",
  "search.tab.visa": "वीज़ा",
  "search.destination": "गंतव्य",
  "search.date": "पसंदीदा तारीख",
  "search.button": "खोजें",
  "search.note": "अभी कोई भुगतान नहीं — हर पूछताछ की पुष्टि रोज़वुड ट्रैवल डिज़ाइनर 24 घंटे में करता है।",
  "section.std": "रोज़वुड मानक",
  "section.destinations": "आप कहाँ जागेंगे",
  "section.hotels": "गंतव्य के अनुसार होटल",
  "section.tours": "टूर और गतिविधियाँ",
  "section.transfers": "आरामदायक आगमन",
  "section.packages": "हॉलिडे पैकेज",
  "section.cruises": "समुद्र और नदी की यात्राएँ",
  "section.why": "क्यों रोज़वुड",
  "section.reviews": "मेहमानों की राय",
  "section.inquiry": "हमारी डेस्क से प्लान करें",
  "section.events": "वीआईपी इवेंट और खेल टिकट",
  "footer.explore": "खोजें",
  "footer.services": "सेवाएँ",
  "footer.contact": "संपर्क करें",
  "footer.legal": "कानूनी",
  "locale.currency": "मुद्रा",
  "locale.language": "भाषा",
  "locale.region": "क्षेत्र",
  "locale.auto": "स्वतः पहचाना गया",
  "tab.home": "होम",
  "tab.hotels": "होटल",
  "tab.packages": "पैकेज",
  "tab.trips": "मेरी यात्राएँ",
  "tab.more": "और",
};

const ar: Partial<Dictionary> = {
  "nav.home": "الرئيسية",
  "nav.hotels": "الفنادق",
  "nav.packages": "باقات العطلات",
  "nav.experiences": "التجارب",
  "nav.cruises": "الرحلات البحرية",
  "nav.services": "الخدمات",
  "nav.contact": "اتصل بنا",
  "cta.plan": "خطّط رحلتك",
  "cta.designer": "تحدّث إلى مصمّم الرحلة",
  "cta.explore": "اكتشف",
  "cta.viewAll": "عرض الكل",
  "cta.click": "اطلب الخيارات",
  "hero.eyebrow": "استوديو سفر خاص · تأسّس 2014",
  "hero.label": "الوجهات",
  "hero.prev": "الوجهة السابقة",
  "hero.next": "الوجهة التالية",
  "hero.hint": "اسحب للسفر",
  "search.tab.stays": "الإقامة",
  "search.tab.holidays": "العطلات",
  "search.tab.events": "الفعاليات",
  "search.tab.transfers": "التوصيل",
  "search.tab.cruises": "الرحلات البحرية",
  "search.tab.visa": "التأشيرة",
  "search.destination": "الوجهة",
  "search.date": "التاريخ المفضّل",
  "search.button": "ابحث",
  "search.note": "لا حاجة للدفع الآن — يؤكّد مصمّم رحلات روزوود كل طلب خلال 24 ساعة.",
  "section.std": "معيار روزوود",
  "section.destinations": "أين ستستيقظ",
  "section.hotels": "مجموعة الفنادق حسب الوجهة",
  "section.tours": "الجولات والأنشطة",
  "section.transfers": "وصول بلا عناء",
  "section.packages": "باقات العطلات",
  "section.cruises": "رحلات المحيط والأنهار",
  "section.why": "لماذا روزوود",
  "section.reviews": "آراء الضيوف",
  "section.inquiry": "خطّط مع فريقنا",
  "section.events": "فعاليات VIP وحضور المباريات",
  "footer.explore": "استكشف",
  "footer.services": "الخدمات",
  "footer.contact": "تواصل معنا",
  "footer.legal": "قانوني",
  "locale.currency": "العملة",
  "locale.language": "اللغة",
  "locale.region": "المنطقة",
  "locale.auto": "تم الكشف تلقائيًا",
  "tab.home": "الرئيسية",
  "tab.hotels": "الفنادق",
  "tab.packages": "الباقات",
  "tab.trips": "رحلاتي",
  "tab.more": "المزيد",
};

const th: Partial<Dictionary> = {
  "nav.home": "หน้าแรก",
  "nav.hotels": "โรงแรม",
  "nav.packages": "แพ็กเกจท่องเที่ยว",
  "nav.experiences": "ประสบการณ์",
  "nav.cruises": "ล่องเรือ",
  "nav.services": "บริการ",
  "nav.contact": "ติดต่อ",
  "cta.plan": "วางแผนทริป",
  "cta.designer": "คุยกับนักออกแบบทริป",
  "cta.explore": "สำรวจ",
  "cta.viewAll": "ดูทั้งหมด",
  "cta.click": "ขอตัวเลือก",
  "hero.eyebrow": "สตูดิโอการเดินทางส่วนตัว · ก่อตั้ง 2014",
  "hero.label": "จุดหมาย",
  "hero.prev": "จุดหมายก่อนหน้า",
  "hero.next": "จุดหมายถัดไป",
  "hero.hint": "ปัดเพื่อไปต่อ",
  "search.tab.stays": "ที่พัก",
  "search.tab.holidays": "ท่องเที่ยว",
  "search.tab.events": "อีเวนต์",
  "search.tab.transfers": "รถรับส่ง",
  "search.tab.cruises": "ล่องเรือ",
  "search.tab.visa": "วีซ่า",
  "search.destination": "จุดหมาย",
  "search.date": "วันที่ต้องการ",
  "search.button": "ค้นหา",
  "search.note": "ไม่ต้องชำระเงินตอนนี้ — นักออกแบบทริปของ RoseWood จะยืนยันทุกคำขอภายใน 24 ชั่วโมง",
  "section.std": "มาตรฐาน RoseWood",
  "section.destinations": "คุณจะตื่นที่ไหน",
  "section.hotels": "คอลเลกชันโรงแรมตามจุดหมาย",
  "section.tours": "ทัวร์และกิจกรรม",
  "section.transfers": "การเดินทางที่ราบรื่น",
  "section.packages": "แพ็กเกจท่องเที่ยว",
  "section.cruises": "ล่องเรือทะเลและแม่น้ำ",
  "section.why": "ทำไมต้อง RoseWood",
  "section.reviews": "รีวิวจากแขก",
  "section.inquiry": "วางแผนกับทีมของเรา",
  "section.events": "อีเวนต์ VIP และบัตรกีฬา",
  "footer.explore": "สำรวจ",
  "footer.services": "บริการ",
  "footer.contact": "ติดต่อเรา",
  "footer.legal": "กฎหมาย",
  "locale.currency": "สกุลเงิน",
  "locale.language": "ภาษา",
  "locale.region": "ภูมิภาค",
  "locale.auto": "ตรวจพบอัตโนมัติ",
  "tab.home": "หน้าแรก",
  "tab.hotels": "โรงแรม",
  "tab.packages": "แพ็กเกจ",
  "tab.trips": "ทริปของฉัน",
  "tab.more": "เพิ่มเติม",
};

const fr: Partial<Dictionary> = {
  "nav.home": "Accueil",
  "nav.hotels": "Hôtels",
  "nav.packages": "Séjours",
  "nav.experiences": "Expériences",
  "nav.cruises": "Croisières",
  "nav.services": "Services",
  "nav.contact": "Contact",
  "cta.plan": "Préparer un voyage",
  "cta.designer": "Parler à un concepteur",
  "cta.explore": "Découvrir",
  "cta.viewAll": "Tout voir",
  "cta.click": "Demander des options",
  "hero.eyebrow": "Atelier de voyage privé · Depuis 2014",
  "hero.label": "Destinations",
  "hero.prev": "Destination précédente",
  "hero.next": "Destination suivante",
  "hero.hint": "Glissez pour voyager",
  "search.tab.stays": "Hôtels",
  "search.tab.holidays": "Séjours",
  "search.tab.events": "Événements",
  "search.tab.transfers": "Transferts",
  "search.tab.cruises": "Croisières",
  "search.tab.visa": "Visa",
  "search.destination": "Destination",
  "search.date": "Date souhaitée",
  "search.button": "Rechercher",
  "search.note": "Aucun paiement maintenant — chaque demande est confirmée par un concepteur RoseWood sous 24 h.",
  "section.std": "Le standard RoseWood",
  "section.destinations": "Où vous vous réveillerez",
  "section.hotels": "Hôtels par destination",
  "section.tours": "Visites et activités",
  "section.transfers": "Arrivées sans effort",
  "section.packages": "Séjours",
  "section.cruises": "Croisières océan et fleuve",
  "section.why": "Pourquoi RoseWood",
  "section.reviews": "Avis des voyageurs",
  "section.inquiry": "Planifiez avec notre bureau",
  "section.events": "Événements VIP et billetterie sportive",
  "footer.explore": "Explorer",
  "footer.services": "Services",
  "footer.contact": "Nous écrire",
  "footer.legal": "Mentions légales",
  "locale.currency": "Devise",
  "locale.language": "Langue",
  "locale.region": "Région",
  "locale.auto": "Détecté automatiquement",
  "tab.home": "Accueil",
  "tab.hotels": "Hôtels",
  "tab.packages": "Séjours",
  "tab.trips": "Mes voyages",
  "tab.more": "Plus",
};

const id: Partial<Dictionary> = {
  "nav.home": "Beranda",
  "nav.hotels": "Hotel",
  "nav.packages": "Paket Liburan",
  "nav.experiences": "Pengalaman",
  "nav.cruises": "Pesiar",
  "nav.services": "Layanan",
  "nav.contact": "Kontak",
  "cta.plan": "Rencanakan perjalanan",
  "cta.designer": "Bicara dengan desainer",
  "cta.explore": "Jelajahi",
  "cta.viewAll": "Lihat semua",
  "cta.click": "Minta pilihan",
  "hero.eyebrow": "Atelier perjalanan privat · Sejak 2014",
  "hero.label": "Destinasi",
  "hero.prev": "Destinasi sebelumnya",
  "hero.next": "Destinasi berikutnya",
  "hero.hint": "Geser untuk jalan",
  "search.tab.stays": "Menginap",
  "search.tab.holidays": "Liburan",
  "search.tab.events": "Acara",
  "search.tab.transfers": "Transfer",
  "search.tab.cruises": "Pesiar",
  "search.tab.visa": "Visa",
  "search.destination": "Destinasi",
  "search.date": "Tanggal pilihan",
  "search.button": "Cari",
  "search.note": "Tanpa pembayaran sekarang — setiap permintaan dikonfirmasi desainer RoseWood dalam 24 jam.",
  "section.std": "Standar RoseWood",
  "section.destinations": "Tempat Anda terbangun",
  "section.hotels": "Koleksi hotel per destinasi",
  "section.tours": "Tur & aktivitas",
  "section.transfers": "Kedatangan tanpa ribet",
  "section.packages": "Paket liburan",
  "section.cruises": "Pelayaran laut & sungai",
  "section.why": "Kenapa RoseWood",
  "section.reviews": "Ulasan tamu",
  "section.inquiry": "Rencanakan bersama kami",
  "section.events": "Acara VIP & tiket olahraga",
  "footer.explore": "Jelajahi",
  "footer.services": "Layanan",
  "footer.contact": "Hubungi kami",
  "footer.legal": "Hukum",
  "locale.currency": "Mata uang",
  "locale.language": "Bahasa",
  "locale.region": "Wilayah",
  "locale.auto": "Terdeteksi otomatis",
  "tab.home": "Beranda",
  "tab.hotels": "Hotel",
  "tab.packages": "Paket",
  "tab.trips": "Perjalanan",
  "tab.more": "Lainnya",
};

const DICTIONARIES: Record<LangCode, Partial<Dictionary>> = { en, hi, ar, th, fr, id };

export function translate(lang: LangCode, key: CopyKey): string {
  return DICTIONARIES[lang]?.[key] ?? en[key];
}
