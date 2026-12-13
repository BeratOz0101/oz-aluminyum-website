# Öz Alüminyum

Kocaeli Derince’de 1999’dan beri alüminyum ve PVC doğrama üreten Öz Alüminyum’un kurumsal sitesi. Canlı adres: [www.ozaluminyumkocaeli.com.tr](https://www.ozaluminyumkocaeli.com.tr).

## Yığın

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript

## Geliştirme

```bash
npm install
npm run dev
```

Site `http://localhost:3000` adresinde açılır.

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Sayfalar

| Yol | İçerik |
| --- | --- |
| `/` | Ana sayfa |
| `/hakkimizda` | Firma hikâyesi ve kullanılan markalar |
| `/urunler` | Alüminyum ve PVC ürün grupları |
| `/projeler` | Uygulama görselleri |
| `/iletisim` | Telefon, WhatsApp, adres ve harita |

## İçerik nerede durur

İş bilgileri `lib/site.ts` içindedir: unvan, kuruluş yılı, adres, telefon, WhatsApp, çalışma saatleri, ürünler, projeler ve markalar. Yeni bir bilgi eklemeden önce kaynağının doğrulanmış olması gerekir. Adres, telefon veya proje uydurulmaz.

Görsel yolları `lib/media.ts` içindedir. Fotoğraflar `public/images` altındadır. Aynı dosyanın kopyası tutulmaz; sayfa kahramanları ve bazı ürün görselleri ilgili proje dosyasına işaret eder.

Marka dosyaları:

- `public/images/brand/oz-aluminyum-lockup-header.png` — açık zemin (üst menü)
- `public/images/brand/oz-aluminyum-lockup.png` — koyu zemin (alt bilgi)
- `public/images/brand/oz-aluminyum-emblem.png` — amblem
- `public/images/brand/og.jpg` — bağlantı önizlemesi
- `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` — sekme ve uygulama ikonları

## Yayın

Site Vercel üzerinden `https://www.ozaluminyumkocaeli.com.tr` adresine çıkar. `NEXT_PUBLIC_SITE_URL` tanımlı değilse üretim derlemesi bu adresi kanonik kök kabul eder (`lib/site.ts`).

`scripts/import-company-photos.mjs` tek seferlik bir içe aktarma betiğidir. Kaynak klasör (`tmp-photo-index`) repoda yoktur; betik bu klasör yokken çalışmaz. İşlenmiş görseller zaten `public/images` altındadır.
