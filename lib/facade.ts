export type FacadeZone = {
  id: string;
  title: string;
  summary: string;
  application: string;
  specs: readonly string[];
  productHref: string;
  productLabel: string;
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
  },
] as const;
