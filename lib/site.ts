export const siteConfig = {
  name: "Öz Alüminyum",
  tagline: "Alüminyum ve PVC doğrama sistemleri",
  description:
    "Öz Alüminyum, 1999’dan beri Kocaeli Derince’de alüminyum doğrama, PVC pencere ve kapı, cephe ve kış bahçesi üretir.",
  keywords: [
    "Öz Alüminyum",
    "Öz Alüminyum Kocaeli",
    "Öz Alüminyum Derince",
    "alüminyum doğrama",
    "alüminyum pencere",
    "alüminyum kapı",
    "alüminyum cephe",
    "PVC doğrama",
    "PVC pencere",
    "PVC kapı",
    "Kömmerling",
    "Çuhadaroğlu",
    "cephe sistemleri",
    "kış bahçesi",
    "yaz bahçesi",
    "Kocaeli",
    "Derince",
    "Marmara",
  ],
  foundedYear: 1999,
  foundedIn: "Kocaeli",
  serviceRegion: "Marmara Bölgesi",
  customerTypes: "Kurumsal ve bireysel müşteriler",
  mainBusiness:
    "Alüminyum ve PVC doğrama sistemleri, cephe sistemleri, yaz/kış bahçe sistemleri ve çeşitli alüminyum uygulamaları",
} as const;

/** Canonical production origin (no trailing slash). */
export const productionSiteUrl = "https://www.ozaluminyumkocaeli.com.tr";

/**
 * Canonical site origin.
 * Prefers NEXT_PUBLIC_SITE_URL when set to a non-localhost URL.
 * Production builds never fall back to localhost.
 */
export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  const isLocalhost =
    !!fromEnv && /^(https?:\/\/)?(localhost|127\.0\.0\.1)(:\d+)?$/i.test(fromEnv);

  if (process.env.NODE_ENV === "production") {
    if (fromEnv && !isLocalhost) return fromEnv;
    return productionSiteUrl;
  }

  if (fromEnv) return fromEnv;
  return "http://localhost:3000";
}

export const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/projeler", label: "Projeler" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export type ProductCategory = {
  slug: string;
  title: string;
  description: string;
  usage: string;
  /** Local path under /public, e.g. "/images/products/aluminyum-pencere.jpg" */
  image: string | null;
};

export type ProjectItem = {
  id: string;
  title: string;
  category: string;
  summary: string;
  location?: string;
  scope?: string;
  /** Local path under /public, e.g. "/images/projects/proje-01.jpg" */
  image: string | null;
  /** Additional photos from the same application (optional) */
  gallery?: string[];
};

export type BrandSystem = {
  name: string;
  purpose: string;
  /** Only set when dealership is explicitly verified */
  dealershipNote?: string;
};

export const companyAbout = {
  whoWeAre:
    "Öz Alüminyum’uz. 1999’dan beri Kocaeli Derince’de alüminyum ve PVC doğrama, cephe ve kış bahçesi üretiyoruz. Pencere, kapı ve cepheyi ölçüye göre imal edip yerine montajını yapıyoruz.",
  founding:
    "1999’da iki kardeş olarak, alüminyum ve PVC doğrama ihtiyacına karşılık vermek için Kocaeli’de başladık.",
  today:
    "Alüminyum ve PVC doğrama, cephe, kış ve yaz bahçesi, sineklik, duşakabin ve kompozit kaplama işini sürdürüyoruz.",
  philosophy:
    "İşe yerinde ölçüyle başlarız. Sistemi açıklığa göre belirler, imalatı ve montajı kendimiz yaparız.",
} as const;

/** Calendar years since the founding year. Founding month is not recorded. */
export function yearsSinceFounding(date = new Date()) {
  return date.getFullYear() - siteConfig.foundedYear;
}

export const defaultTitle =
  "Öz Alüminyum | Alüminyum ve PVC Doğrama, Kocaeli";

export const workSteps = [
  {
    title: "Keşif ve ölçü",
    description:
      "Kendi ekibimiz yerinde inceler, açıklıkları ölçer.",
  },
  {
    title: "Sistem ve teklif",
    description:
      "Profili ve camı seçer, teknik çizimle birlikte net teklif çıkarırız.",
  },
  {
    title: "İmalat",
    description:
      "Doğramayı kendi imalatımızda, alınan ölçüye göre üretiriz.",
  },
  {
    title: "Montaj",
    description:
      "Kendi ekibimiz yerine takar, contalar, ayarlar ve teslim eder.",
  },
] as const;

export const coreValues = [
  "Kalite",
  "Güvenilirlik",
  "İşçilik",
  "Zamanında teslim",
  "Müşteri memnuniyeti",
  "Teknik destek",
  "Ölçüye göre imalat",
  "Ürün çeşitliliği",
  "Uzun ömürlü sistemler",
] as const;

export const brandWords = ["Kaliteli", "Güvenilir", "Profesyonel"] as const;

export const productCategories: ProductCategory[] = [
  {
    slug: "aluminyum-pencere-sistemleri",
    title: "Alüminyum Pencere Sistemleri",
    description: "Sabit, açılır ve vasistas kanatlı alüminyum pencere. Ölçüye göre üretilir.",
    usage: "Konut, iş yeri, ticari ve diğer yapılar",
    image: "/images/projects/ozel-pencere-01.jpg",
  },
  {
    slug: "aluminyum-kapi-sistemleri",
    title: "Alüminyum Kapı Sistemleri",
    description: "Bina ve dükkân girişleri için alüminyum kapı.",
    usage: "Bina girişleri, iş yerleri, ticari yapılar",
    image: "/images/products/aluminyum-kapi.jpg",
  },
  {
    slug: "aluminyum-cephe-sistemleri",
    title: "Alüminyum Cephe Sistemleri",
    description:
      "Giydirme cephe ve alüminyum cephe kaplaması. Ticari yapı ve iş merkezlerinde uygulanır.",
    usage: "Ticari yapılar, iş merkezleri, modern yapılar",
    image: "/images/projects/ticari-cephe-01.jpg",
  },
  {
    slug: "pvc-pencere-ve-kapi-sistemleri",
    title: "PVC Pencere ve Kapı Sistemleri",
    description: "Konut ve iş yeri için PVC pencere ve kapı doğraması.",
    usage: "Konutlar, iş yerleri ve çeşitli yapılar",
    image: "/images/products/pvc-pencere-kapi.jpg",
  },
  {
    slug: "aluminyum-dograma-uygulamalari",
    title: "Alüminyum Doğrama Uygulamaları",
    description: "Ölçüye göre hazırlanan alüminyum doğrama.",
    usage: "Konut, ticari ve endüstriyel yapılar",
    image: "/images/products/aluminyum-dograma.jpg",
  },
  {
    slug: "yaz-kis-bahce-sistemleri",
    title: "Yaz / Kış Bahçe Sistemleri",
    description:
      "Balkon, teras ve bahçeyi cam ve alüminyum profille kapatan sistem.",
    usage: "Balkon, teras, bahçe, kafe ve restoranlar",
    image: "/images/projects/villa-kompozit-02.jpg",
  },
  {
    slug: "sineklik-sistemleri",
    title: "Sineklik Sistemleri",
    description: "Pencere ve kapı açıklığına takılan sineklik.",
    usage: "Konut, iş yeri ve çeşitli yapılar",
    image: "/images/products/sineklik.jpg",
  },
  {
    slug: "dusakabin-sistemleri",
    title: "Duşakabin Sistemleri",
    description: "Cam ve alüminyum profilden duşakabin.",
    usage: "Konut, otel ve çeşitli ticari yapılar",
    image: "/images/products/dusakabin.jpg",
  },
  {
    slug: "kompozit-kaplama",
    title: "Kompozit Kaplama",
    description: "Dış cepheye uygulanan alüminyum kompozit panel kaplama.",
    usage: "Ticari yapılar, iş merkezleri ve cepheler",
    image: "/images/projects/villa-kompozit-01.jpg",
  },
  {
    slug: "proje-ve-uygulama-hizmetleri",
    title: "Proje ve Uygulama Hizmetleri",
    description: "Ölçü, imalat ve montajın birlikte yürüdüğü uygulama işi.",
    usage: "Yeni yapılar, yenileme ve tadilat projeleri",
    image: "/images/projects/ticari-cephe-02.jpg",
  },
];

/**
 * Project titles and summaries describe only what is visible in the photos.
 * No invented locations, customers, dates, or claims.
 */
export const projects: ProjectItem[] = [
  {
    id: "villa-kompozit-cam",
    title: "Alüminyum cephe ve cam sistem uygulaması",
    category: "Alüminyum Cephe",
    summary:
      "Modern konut yapısında grafit kompozit kaplama, alüminyum doğrama ve cam sistem detaylarının yer aldığı uygulama görselleri.",
    image: "/images/projects/villa-kompozit-01.jpg",
    gallery: ["/images/projects/villa-kompozit-02.jpg"],
  },
  {
    id: "ticari-cam-cephe",
    title: "Alüminyum cam cephe uygulaması",
    category: "Alüminyum Cephe",
    summary:
      "Ticari yapıda alüminyum cam cephe ve kompozit panel montajına ait uygulama görselleri.",
    image: "/images/projects/ticari-cephe-01.jpg",
    gallery: ["/images/projects/ticari-cephe-02.jpg"],
  },
  {
    id: "konut-cephe",
    title: "Konut cephe uygulaması",
    category: "Alüminyum Cephe",
    summary:
      "Çok katlı konut yapısında alüminyum doğrama ve cephe detaylarının yer aldığı uygulama görselleri.",
    image: "/images/projects/konut-cephe-01.jpg",
    gallery: [
      "/images/projects/konut-cephe-02.jpg",
      "/images/projects/konut-cephe-03.jpg",
    ],
  },
  {
    id: "cam-cati-teras",
    title: "Cam çatı ve teras uygulaması",
    category: "Yaz / Kış Bahçe",
    summary:
      "Cam çatı ve teras örtü sistemine ait montaj ve uygulama görselleri.",
    image: "/images/projects/cam-cati-01.jpg",
    gallery: [
      "/images/projects/cam-cati-02.jpg",
      "/images/projects/cam-cati-03.jpg",
    ],
  },
  {
    id: "villa-dograma",
    title: "Villa alüminyum doğrama",
    category: "Alüminyum Doğrama",
    summary:
      "Modern konut cephesinde alüminyum pencere ve kapı uygulamalarına ait görseller.",
    image: "/images/projects/villa-dograma-01.jpg",
    gallery: [
      "/images/projects/villa-dograma-02.jpg",
      "/images/projects/villa-dograma-03.jpg",
    ],
  },
  {
    id: "moduler-unite",
    title: "Modüler ünite kaplama",
    category: "Kompozit Kaplama",
    summary:
      "Modüler yapı ünitelerinde kompozit kaplama ve alüminyum çerçeve detayları.",
    image: "/images/projects/moduler-unite-01.jpg",
    gallery: ["/images/projects/moduler-unite-02.jpg"],
  },
  {
    id: "cam-korkuluk",
    title: "Cam korkuluk uygulaması",
    category: "Alüminyum Uygulama",
    summary:
      "Merdiven ve kat geçişlerinde cam korkuluk montajına ait uygulama görselleri.",
    image: "/images/projects/cam-korkuluk-01.jpg",
    gallery: ["/images/projects/cam-korkuluk-02.jpg"],
  },
  {
    id: "ozel-pencere",
    title: "Özel pencere montajı",
    category: "Alüminyum Pencere",
    summary:
      "Özel ölçü alüminyum pencere montajına ait saha uygulaması.",
    image: "/images/projects/ozel-pencere-01.jpg",
  },
];

export const brandSystems: BrandSystem[] = [
  {
    name: "Adopen",
    purpose: "PVC pencere ve kapı sistemleri",
  },
  {
    name: "Winsa",
    purpose: "PVC pencere ve kapı sistemleri",
  },
  {
    name: "Kömmerling",
    purpose: "Alman menşeli PVC pencere ve kapı sistemleri",
    dealershipNote: "PVC pencere ve kapıda Kömmerling bayisiyiz.",
  },
  {
    name: "ASAŞ",
    purpose: "Alüminyum profil ve alüminyum sistemler",
  },
  {
    name: "Çuhadaroğlu",
    purpose: "Alüminyum profil ve cephe sistemleri",
  },
  {
    name: "Akpa",
    purpose: "Alüminyum profil ve alüminyum sistemler",
  },
];

export const whyChooseUs = [
  {
    title: "Malzeme",
    description:
      "İşe uygun alüminyum ve PVC profili seçeriz.",
  },
  {
    title: "1999’dan beri",
    description:
      "Kocaeli Derince’de, aynı işte ve aynı adreste çalışıyoruz.",
  },
  {
    title: "İmalat ve montaj",
    description: "Ölçüyü, imalatı ve montajı kendimiz yaparız.",
  },
  {
    title: "Ölçüye göre sistem",
    description:
      "Açıklığa ve kullanıma göre pencere, kapı veya cephe sistemini belirleriz.",
  },
] as const;

export const contactInfo = {
  phones: [
    {
      display: "0537 454 58 10",
      tel: "+905374545810",
      label: "Cep telefonu",
    },
    {
      display: "0262 239 80 44",
      tel: "+902622398044",
      label: "Sabit hat",
    },
  ],
  whatsapp: {
    display: "0537 454 58 10",
    /** Digits only with country code for wa.me */
    e164: "905374545810",
  },
  email: "ozaluminyum_61@hotmail.com",
  address:
    "Sırrıpaşa Mah. Öğretmenler Cad. Hicret Cami altı No: 22 D: A 41900 Derince / Kocaeli",
  /** Structured form of `address`. No extra location facts. */
  streetAddress:
    "Sırrıpaşa Mah. Öğretmenler Cad. Hicret Cami altı No: 22 D: A",
  postalCode: "41900",
  city: "Kocaeli",
  district: "Derince",
  /** Same query already used by the contact page map embed. */
  mapsQuery: "Öz Alüminyum, Sırrıpaşa, Derince, Kocaeli",
  workingHours: {
    weekdays: "Hafta içi: 08:00 – 18:00",
    saturday: "Cumartesi: 09:00 – 17:30",
    sunday: "Pazar: Kapalı",
    weekdayOpens: "08:00",
    weekdayCloses: "18:00",
    saturdayOpens: "09:00",
    saturdayCloses: "17:30",
  },
} as const;

export function getWhatsAppUrl(message?: string) {
  const base = `https://wa.me/${contactInfo.whatsapp.e164}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getMailtoUrl() {
  return `mailto:${contactInfo.email}`;
}
