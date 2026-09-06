export const siteConfig = {
  name: "Öz Alüminyum",
  tagline: "Alüminyum ve PVC doğrama sistemleri",
  description:
    "Öz Alüminyum — 1999'dan beri Kocaeli Derince'de alüminyum ve PVC pencere, kapı, cephe ve yaz/kış bahçe sistemleri sunan firma. Marmara Bölgesi'nde kurumsal ve bireysel projelere hizmet verir.",
  keywords: [
    "Öz Alüminyum",
    "alüminyum pencere",
    "alüminyum kapı",
    "PVC pencere",
    "PVC kapı",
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
    "Öz Alüminyum, alüminyum profil ve sistem çözümleri alanında faaliyet gösteren, mimari ve endüstriyel uygulamalara yönelik hizmetler sunan bir firmadır. Pencere, kapı, cephe ve farklı alüminyum uygulamalarında estetik, dayanıklı ve işlevsel çözümler geliştirmektedir. Her projeyi kendi ihtiyaçları doğrultusunda değerlendirerek kaliteli işçilik ve güvenilir hizmet anlayışını ön planda tutmaktadır. Öz Alüminyum, modern yapıların ihtiyaçlarına uygun çözümler sunmayı hedeflemektedir.",
  founding:
    "1999 yılında iki kardeş tarafından, dönemin alüminyum ve PVC mimari ihtiyaçlarına karşılık vermek amacıyla kurulmuştur.",
  today:
    "Alüminyum ve PVC doğrama, kış/yaz bahçe sistemleri, cephe sistemleri, sineklik, duşakabin, kompozit kaplama ve çeşitli alüminyum uygulamaları gerçekleştirmektedir.",
  philosophy:
    "Öz Alüminyum, her projeyi müşterinin ihtiyaçları ve kullanım alanının özellikleri doğrultusunda değerlendirmektedir. Kaliteli malzeme, özenli işçilik ve doğru uygulamayı bir arada sunmaya önem vermektedir. Proje sürecinde müşteriyle iletişimi ve ihtiyaçların doğru anlaşılmasını ön planda tutmaktadır. Planlama, uygulama ve teslim aşamalarında düzenli ve titiz bir çalışma anlayışı benimsemektedir. Amacı, estetik, dayanıklı ve uzun ömürlü alüminyum çözümleri sunarak müşteri memnuniyetini sağlamaktır.",
} as const;

export const coreValues = [
  "Kalite",
  "Güvenilirlik",
  "İşçilik",
  "Zamanında teslim",
  "Müşteri memnuniyeti",
  "Teknik destek",
  "Proje çözümü",
  "Ürün çeşitliliği",
  "Uzun ömürlü sistemler",
] as const;

export const brandWords = ["Kaliteli", "Güvenilir", "Profesyonel"] as const;

export const productCategories: ProductCategory[] = [
  {
    slug: "aluminyum-pencere-sistemleri",
    title: "Alüminyum Pencere Sistemleri",
    description: "Farklı yapı ihtiyaçlarına yönelik alüminyum pencere çözümleri.",
    usage: "Konut, iş yeri, ticari ve diğer yapılar",
    image: "/images/products/aluminyum-pencere.jpg",
  },
  {
    slug: "aluminyum-kapi-sistemleri",
    title: "Alüminyum Kapı Sistemleri",
    description: "Dayanıklı ve estetik alüminyum kapı uygulamaları.",
    usage: "Bina girişleri, iş yerleri, ticari yapılar",
    image: "/images/products/aluminyum-kapi.jpg",
  },
  {
    slug: "aluminyum-cephe-sistemleri",
    title: "Alüminyum Cephe Sistemleri",
    description:
      "Yapıların dış görünüm ve kullanım ihtiyaçlarına yönelik alüminyum cephe çözümleri.",
    usage: "Ticari yapılar, iş merkezleri, modern yapılar",
    image: "/images/products/aluminyum-cephe.jpg",
  },
  {
    slug: "pvc-pencere-ve-kapi-sistemleri",
    title: "PVC Pencere ve Kapı Sistemleri",
    description: "Isı ve kullanım ihtiyaçlarına uygun PVC doğrama uygulamaları.",
    usage: "Konutlar, iş yerleri ve çeşitli yapılar",
    image: "/images/products/pvc-pencere-kapi.jpg",
  },
  {
    slug: "aluminyum-dograma-uygulamalari",
    title: "Alüminyum Doğrama Uygulamaları",
    description:
      "Projeye ve ölçülere göre hazırlanan alüminyum doğrama çözümleri.",
    usage: "Konut, ticari ve endüstriyel yapılar",
    image: "/images/products/aluminyum-dograma.jpg",
  },
  {
    slug: "yaz-kis-bahce-sistemleri",
    title: "Yaz / Kış Bahçe Sistemleri",
    description:
      "Mekânların dört mevsim kullanılmasına yönelik alüminyum ve cam bahçe sistemleri.",
    usage: "Balkon, teras, bahçe, kafe ve restoranlar",
    image: "/images/products/yaz-kis-bahce.jpg",
  },
  {
    slug: "sineklik-sistemleri",
    title: "Sineklik Sistemleri",
    description:
      "Yapıların pencere ve kapı açıklıkları için sineklik uygulamaları.",
    usage: "Konut, iş yeri ve çeşitli yapılar",
    image: "/images/products/sineklik.jpg",
  },
  {
    slug: "dusakabin-sistemleri",
    title: "Duşakabin Sistemleri",
    description:
      "Banyo alanlarına yönelik cam ve alüminyum duşakabin uygulamaları.",
    usage: "Konut, otel ve çeşitli ticari yapılar",
    image: "/images/products/dusakabin.jpg",
  },
  {
    slug: "kompozit-kaplama",
    title: "Kompozit Kaplama",
    description:
      "Yapıların dış cephelerinde kullanılan kompozit kaplama uygulamaları.",
    usage: "Ticari yapılar, iş merkezleri ve cepheler",
    image: "/images/products/kompozit-kaplama.jpg",
  },
  {
    slug: "proje-ve-uygulama-hizmetleri",
    title: "Proje ve Uygulama Hizmetleri",
    description:
      "İhtiyaca göre ölçülendirme, çözümleme ve uygulama süreçleri.",
    usage: "Yeni yapılar, yenileme ve tadilat projeleri",
    image: "/images/products/proje-uygulama.jpg",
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
    dealershipNote:
      "Öz Alüminyum, Kömmerling bayisidir ve 1. sınıf malzeme kullanmaktadır.",
  },
  {
    name: "ASAŞ",
    purpose: "Alüminyum profil ve alüminyum sistemler",
  },
  {
    name: "Cuhadaroğlu",
    purpose: "Alüminyum profil ve cephe sistemleri",
  },
  {
    name: "Akpa",
    purpose: "Alüminyum profil ve alüminyum sistemler",
  },
];

export const whyChooseUs = [
  {
    title: "Kaliteli malzeme",
    description:
      "Proje ihtiyacına uygun alüminyum ve PVC sistemlerde kaliteli malzeme seçimine önem veririz.",
  },
  {
    title: "Güvenilir hizmet",
    description:
      "1999'dan beri Kocaeli merkezli çalışmamızla kurumsal ve bireysel müşterilere düzenli ve güvenilir hizmet sunarız.",
  },
  {
    title: "Profesyonel uygulama",
    description:
      "Ölçülendirme, planlama ve uygulamada özenli işçilik ile doğru çözümleri bir arada yürütürüz.",
  },
  {
    title: "Proje odaklı çözüm",
    description:
      "Her projeyi kullanım alanı ve müşteri ihtiyacına göre değerlendirerek uygun ürün ve uygulama öneririz.",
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
  city: "Kocaeli",
  district: "Derince",
  workingHours: {
    weekdays: "Hafta içi: 08:00 – 18:00",
    saturday: "Cumartesi: 09:00 – 17:30",
    sunday: "Pazar: Kapalı",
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
