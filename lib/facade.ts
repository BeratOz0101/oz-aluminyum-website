/**
 * Hotspot boxes are percentages of `interactiveFacade` (1280×720).
 * Coordinates were checked against a grid on that image.
 */
export type FacadeZone = {
  id: string;
  title: string;
  summary: string;
  application: string;
  specs: readonly string[];
  productHref: string;
  productLabel: string;
  pin: { x: number; y: number };
  area: { x: number; y: number; w: number; h: number };
};

export const facadeZones: readonly FacadeZone[] = [
  {
    id: "giydirme-cephe",
    title: "Giydirme Cephe",
    summary:
      "Alüminyum düşey ve yatay profile camın bağlandığı cephe. Üst katlarda kat yüksekliğinde cam yüzey için kullanılır.",
    application: "Ofis, iş merkezi ve ticari yapılar.",
    specs: ["Alüminyum taşıyıcı profil", "Kat yüksekliğinde cam", "Dış cepheden montaj"],
    productHref: "/urunler#aluminyum-cephe-sistemleri",
    productLabel: "Cephe sistemleri",
    pin: { x: 30, y: 27 },
    area: { x: 13, y: 16, w: 34, h: 20 },
  },
  {
    id: "kompozit",
    title: "Kompozit Cephe Kaplama",
    summary:
      "Alüminyum kompozit panelin cephe alt konstrüksiyonuna kaplanması. Düz yüzey ve derz için kullanılır.",
    application: "Ticari cepheler ve iş merkezleri.",
    specs: ["Alüminyum kompozit panel", "Derzli kaplama", "Cephe alt konstrüksiyonu"],
    productHref: "/urunler#kompozit-kaplama",
    productLabel: "Kompozit kaplama",
    pin: { x: 54, y: 24 },
    area: { x: 48, y: 15, w: 33, h: 22 },
  },
  {
    id: "pencere",
    title: "Alüminyum Pencere Doğrama",
    summary:
      "Alüminyum kasa ve kanattan oluşan pencere. Sabit, açılır veya vasistas kanatla, ölçüye göre üretilir.",
    application: "Konut ve iş yeri.",
    specs: ["Alüminyum kasa ve kanat", "Sabit veya açılır kanat", "Ölçüye göre imalat"],
    productHref: "/urunler#aluminyum-pencere-sistemleri",
    productLabel: "Pencere sistemleri",
    pin: { x: 69, y: 28 },
    area: { x: 60, y: 21, w: 18, h: 15 },
  },
  {
    id: "surme",
    title: "Sürme Sistemler",
    summary:
      "Kanadın ray üzerinde yana kaydığı alüminyum doğrama. Geniş teras açıklıklarında kullanılır.",
    application: "Teras ve balkon çıkışları.",
    specs: ["Raylı sürme kanat", "Geniş açıklık", "Alüminyum kasa"],
    productHref: "/urunler#aluminyum-kapi-sistemleri",
    productLabel: "Kapı sistemleri",
    pin: { x: 34, y: 44 },
    area: { x: 16, y: 37.5, w: 52, h: 12 },
  },
  {
    id: "korkuluk",
    title: "Cam & Alüminyum Korkuluk",
    summary:
      "Balkon ve teras kenarına takılan cam korkuluk. Cam levha alüminyum bağlantıyla tutulur.",
    application: "Balkon, teras ve merdiven.",
    specs: ["Cam levha", "Alüminyum bağlantı", "Kenar montajı"],
    productHref: "/urunler#aluminyum-dograma-uygulamalari",
    productLabel: "Alüminyum doğrama",
    pin: { x: 46, y: 57.6 },
    area: { x: 16, y: 55.4, w: 63, h: 4.6 },
  },
  {
    id: "kis-bahcesi",
    title: "Cam Balkon & Kış Bahçesi",
    summary:
      "Köşe veya çıkma hacmi cam ve alüminyumla kapatan sistem. Balkon ve kış bahçesinde uygulanır.",
    application: "Balkon, teras ve kış bahçesi.",
    specs: ["Alüminyum profil", "Cam kapanış", "Köşe ve çıkma"],
    productHref: "/urunler#yaz-kis-bahce-sistemleri",
    productLabel: "Yaz / kış bahçe",
    pin: { x: 85.5, y: 51 },
    area: { x: 80, y: 43, w: 12.5, h: 18 },
  },
  {
    id: "vitrin",
    title: "Mağaza Vitrini & Giriş Sistemleri",
    summary:
      "Zemin katta geniş cam vitrin ve çift kanatlı alüminyum giriş kapısı.",
    application: "Dükkân, mağaza ve bina girişi.",
    specs: ["Geniş cam vitrin", "Alüminyum giriş kapısı", "Zemin kat montajı"],
    productHref: "/urunler#aluminyum-kapi-sistemleri",
    productLabel: "Kapı sistemleri",
    pin: { x: 27, y: 76.5 },
    area: { x: 15, y: 68.5, w: 73, h: 14.5 },
  },
] as const;
