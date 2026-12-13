/** Coordinates are pixels of the 1152×864 renders (4:3). Day and dusk share this frame. */

export type CepheRect = { x: number; y: number; w: number; h: number };

export type CepheZone = {
  id: string;
  title: string;
  label: string;
  paragraphs: readonly string[];
  detail: string;
  rects: readonly CepheRect[];
  /** Extra outline that is not a rectangle, in the same pixel space. */
  polygons?: readonly string[];
  /** Zoom origin, percent of the frame. */
  focus: { x: number; y: number };
};

export const cepheFrame = { width: 1152, height: 864 } as const;

export const cepheImages = {
  day: "/cephe/bina-ana.webp",
  dusk: "/cephe/bina-aksam.webp",
} as const;

export const cepheZones: readonly CepheZone[] = [
  {
    id: "vitrin",
    title: "Vitrin ve giriş",
    label: "Vitrin",
    paragraphs: [
      "Zemin kat camı alüminyum kayıtla bölünür. Giriş kapısı aynı doğramanın içindedir.",
      "Dükkân ve bina girişinde uygulanır. Ölçü yerinde alınır, imalat ve montaj bizde kalır.",
    ],
    detail: "/cephe/detay-vitrin.webp",
    rects: [{ x: 418, y: 668, w: 430, h: 132 }],
    focus: { x: 54.5, y: 84 },
  },
  {
    id: "balkon",
    title: "Cam balkon korkuluğu",
    label: "Korkuluk",
    paragraphs: [
      "Konsol balkonun kenarında cam levha, üstte alüminyum el tutamağı vardır.",
      "Cam, döşeme bandına alttan bağlanır. Kat balkonlarında aynı detay tekrarlanır.",
    ],
    detail: "/cephe/detay-balkon.webp",
    rects: [
      { x: 488, y: 276, w: 128, h: 44 },
      { x: 480, y: 388, w: 136, h: 46 },
      { x: 472, y: 500, w: 144, h: 48 },
      { x: 464, y: 610, w: 150, h: 48 },
    ],
    focus: { x: 47.5, y: 42 },
  },
  {
    id: "pencere",
    title: "Alüminyum pencere",
    label: "Pencere",
    paragraphs: [
      "Kasa ve kanat alüminyum profildendir. Üst kanat vasistas olarak dışa eğilir, alt cam sabittir.",
      "Açıklığa göre üretilir. Cephe bandının içine oturur.",
    ],
    detail: "/cephe/detay-pencere.webp",
    rects: [
      { x: 408, y: 236, w: 48, h: 86 },
      { x: 402, y: 356, w: 50, h: 88 },
      { x: 396, y: 476, w: 52, h: 86 },
      { x: 390, y: 588, w: 52, h: 64 },
      { x: 716, y: 228, w: 64, h: 92 },
      { x: 722, y: 362, w: 66, h: 90 },
      { x: 728, y: 484, w: 66, h: 84 },
      { x: 734, y: 588, w: 62, h: 60 },
      { x: 812, y: 252, w: 46, h: 72 },
      { x: 820, y: 372, w: 46, h: 72 },
      { x: 828, y: 492, w: 48, h: 68 },
    ],
    focus: { x: 62, y: 32 },
  },
  {
    id: "kompozit",
    title: "Kompozit cephe kaplaması",
    label: "Kompozit",
    paragraphs: [
      "Antrasit kompozit panel, yatay bant ve düşey şerit olarak derzle ayrılır.",
      "Panel, cephe alt konstrüksiyonuna bağlanır. Parapet ve kat aralarında aynı kaplama kullanılır.",
    ],
    detail: "/cephe/detay-kompozit.webp",
    rects: [
      { x: 656, y: 210, w: 42, h: 440 },
      { x: 348, y: 232, w: 270, h: 16 },
      { x: 344, y: 354, w: 280, h: 16 },
      { x: 340, y: 476, w: 286, h: 16 },
      { x: 708, y: 222, w: 170, h: 14 },
      { x: 714, y: 360, w: 158, h: 14 },
      { x: 720, y: 484, w: 148, h: 14 },
    ],
    polygons: ["380,206 700,150 890,214 852,258 410,254"],
    focus: { x: 55, y: 18 },
  },
] as const;
