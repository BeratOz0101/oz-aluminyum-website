/**
 * Experience configuration — scene/camera/hotspot data for extensibility.
 * Pavilion GLB path is replaceable without rewriting scene architecture.
 */

export const EXPERIENCE_MODEL = {
  /**
   * Preferred production asset (Draco-compressed GLB supported).
   * Not yet present in the repository — TemporaryPavilion is used until placed.
   */
  pavilionGlb: "/models/showroom-pavilion.glb",
  /**
   * Drei useGLTF Draco decoder path.
   * `true` enables CDN decoders (loaded only when the asset is Draco-compressed).
   * Pass a string path to self-host decoder binaries instead.
   */
  draco: true as boolean | string,
  /**
   * Future product models register here.
   */
  products: {
    aluminumWindow: "/models/products/aluminum-window.glb",
  },
} as const;

export const EXPERIENCE_CAMERA = {
  showroom: {
    introFrom: [10.5, 6.2, 12.5] as [number, number, number],
    position: [7.2, 3.6, 8.4] as [number, number, number],
    target: [0, 1.4, 0] as [number, number, number],
    fov: 42,
    minDistance: 4.5,
    maxDistance: 16,
    maxPolarAngle: Math.PI * 0.49,
    introDurationMs: 1600,
  },
  productLab: {
    position: [2.4, 1.4, 3.2] as [number, number, number],
    target: [0, 1.1, 0] as [number, number, number],
    fov: 40,
  },
} as const;

export const SHOWROOM_HOTSPOT = {
  id: "aluminum-glazing",
  label: "Alüminyum cam sistemi",
  position: [1.15, 1.85, 2.05] as [number, number, number],
  title: "Alüminyum ve cam birlikteliği",
  body: "Bu kurgusal showroom pavyonu, alüminyum doğrama ve cam yüzeylerin mimari ölçekte nasıl buluştuğunu göstermek için tasarlandı. Gerçek uygulama referanslarınız aşağıdaki proje bölümünde yer alır.",
  ctaLabel: "Ürün laboratuvarına geç",
  ctaAction: "product-lab" as const,
} as const;

export type ExperienceMode = "showroom" | "product-lab";

export const EXPERIENCE_COPY = {
  loading: "Mimari deneyim hazırlanıyor",
  readyHint: "Sahnede gezinin · hotspot ile keşfedin",
  unsupported:
    "Bu cihazda etkileşimli 3D deneyim desteklenmiyor. Aşağıdaki bölümlerden ürün ve projeleri inceleyebilirsiniz.",
  loadError:
    "3D sahne yüklenemedi. Sayfayı yenileyebilir veya içerik bölümlerine devam edebilirsiniz.",
  contextLost:
    "Görüntüleme bağlamı kesildi. Tekrar deneyebilir veya aşağıdaki içerik bölümlerine devam edebilirsiniz.",
  mobileFallbackTitle: "Mimari showroom",
  mobileFallbackBody:
    "Mobilde hafif 2D görünüm kullanılıyor. Masaüstünde tam etkileşimli pavyon deneyimi açılır.",
  showroomIntro:
    "Kurgusal bir alüminyum-cam pavyonunda sistemleri keşfedin. Gerçek proje fotoğrafları sayfanın devamında yer alır.",
  productLabTitle: "Ürün laboratuvarı",
  productLabBody:
    "Burada ileride alüminyum pencere ve kapı modelleriyle etkileşimli inceleme sunulacak. Şu an geçiş altyapısı hazır.",
  backToShowroom: "Pavyona dön",
  retry3d: "3D deneyimi yeniden dene",
} as const;

/** Progressive load: idle timeout / fallback delay before importing R3F. */
export const EXPERIENCE_LOAD_GATE = {
  idleTimeoutMs: 1800,
  fallbackDelayMs: 700,
} as const;
