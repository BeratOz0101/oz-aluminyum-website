/**
 * Local image path helpers for Öz Alüminyum photography.
 *
 * Place files under:
 * - public/images/hero/
 * - public/images/brand/
 * - public/images/projects/
 * - public/images/products/
 * - public/images/about/
 *
 * Then set the matching `image` field in lib/site.ts
 * (e.g. "/images/projects/proje-01.jpg").
 */

/**
 * Homepage hero background — daylight architectural facade (systems company).
 */
export const heroBackground = {
  src: "/images/hero/home-hero-villa.jpg",
  alt: "",
  /** Building mass right; calm sky/wall left for typography */
  objectPosition: "72% 48%",
} as const;

/**
 * Scroll storytelling — three visually distinct stages:
 * Architecture (whole building) → System (glazing) → Detail (profile).
 */
export const xrayStages = {
  architecture: {
    src: "/images/home/xray-architecture.jpg",
    objectPosition: "center 45%",
  },
  system: {
    src: "/images/home/xray-system.jpg",
    objectPosition: "center 48%",
  },
  detail: {
    src: "/images/home/xray-detail.jpg",
    objectPosition: "center 50%",
  },
} as const;

/**
 * Per-page hero backgrounds for internal pages.
 */
export const pageHeroImages = {
  hakkimizda: {
    src: "/images/hero/hakkimizda.jpg",
    alt: "",
    objectPosition: "center 40%",
  },
  urunler: {
    src: "/images/hero/urunler.jpg",
    alt: "",
    objectPosition: "center 45%",
  },
  projeler: {
    src: "/images/hero/projeler.jpg",
    alt: "",
    objectPosition: "center 40%",
  },
  iletisim: {
    src: "/images/hero/iletisim.jpg",
    alt: "",
    objectPosition: "center 50%",
  },
} as const;

export type PageHeroKey = keyof typeof pageHeroImages;

/** Supporting photos for Hakkımızda */
export const aboutSupportImage = {
  src: "/images/about/saha-araci.jpg",
  alt: "Öz Alüminyum saha aracı",
} as const;

export const aboutDetailImage = {
  src: "/images/about/uygulama-detay.jpg",
  alt: "Alüminyum ve cam uygulama detayı",
} as const;

/** Wide architectural image under homepage intro copy */
export const homeIntroImage = {
  src: "/images/home/intro-wide.jpg",
  alt: "Modern alüminyum cephe ve cam sistem uygulaması",
} as const;

/** Equal-weight homepage application strip */
export const homeStripImages = [
  {
    src: "/images/home/strip-01.jpg",
    alt: "Alüminyum cephe ve kompozit kaplama uygulaması",
  },
  {
    src: "/images/home/strip-02.jpg",
    alt: "Villa alüminyum doğrama uygulaması",
  },
  {
    src: "/images/home/strip-03.jpg",
    alt: "Cam çatı ve teras uygulaması",
  },
] as const;

/** Brand assets */
export const brand = {
  emblem: {
    src: "/images/brand/oz-aluminyum-emblem.png",
    width: 375,
    height: 236,
  },
  /** Full lockup (emblem + wordmark) — preferred for dark backgrounds */
  lockup: {
    src: "/images/brand/oz-aluminyum-lockup.png",
    width: 1011,
    height: 236,
  },
  /**
   * Same official lockup with black background removed for light surfaces
   * (header). Colors and proportions unchanged.
   */
  lockupHeader: {
    src: "/images/brand/oz-aluminyum-lockup-header.png",
    width: 1011,
    height: 236,
  },
} as const;

export function projectImagePath(id: string, extension = "jpg") {
  return `/images/projects/${id}.${extension}`;
}

export function productImagePath(slug: string, extension = "jpg") {
  return `/images/products/${slug}.${extension}`;
}
