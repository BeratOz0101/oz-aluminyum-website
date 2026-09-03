import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("tmp-photo-index");
const ROOT = path.resolve("public/images");

const jobs = [
  // Heroes
  { from: "62.jpg", to: "hero/home-facade.jpg", w: 2400 },
  { from: "15.jpg", to: "hero/hakkimizda.jpg", w: 2400 },
  { from: "08.jpg", to: "hero/urunler.jpg", w: 2400 },
  { from: "12.jpg", to: "hero/projeler.jpg", w: 2400 },
  { from: "76.jpg", to: "hero/iletisim.jpg", w: 2400 },

  // About support
  { from: "15.jpg", to: "about/saha-araci.jpg", w: 1600 },

  // Products
  { from: "19.jpg", to: "products/aluminyum-pencere.jpg", w: 1600 },
  { from: "06.jpg", to: "products/aluminyum-kapi.jpg", w: 1600 },
  { from: "67.jpg", to: "products/aluminyum-cephe.jpg", w: 1600 },
  { from: "40.jpg", to: "products/aluminyum-dograma.jpg", w: 1600 },
  { from: "03.jpg", to: "products/yaz-kis-bahce.jpg", w: 1600 },
  { from: "11.jpg", to: "products/dusakabin.jpg", w: 1600 },
  { from: "26.jpg", to: "products/kompozit-kaplama.jpg", w: 1600 },
  { from: "21.jpg", to: "products/proje-uygulama.jpg", w: 1600 },

  // Projects — konut apartman
  { from: "12.jpg", to: "projects/konut-cephe-01.jpg", w: 1800 },
  { from: "15.jpg", to: "projects/konut-cephe-02.jpg", w: 1800 },
  { from: "22.jpg", to: "projects/konut-cephe-03.jpg", w: 1800 },

  // Projects — cam çatı / teras
  { from: "03.jpg", to: "projects/cam-cati-01.jpg", w: 1800 },
  { from: "08.jpg", to: "projects/cam-cati-02.jpg", w: 1800 },
  { from: "09.jpg", to: "projects/cam-cati-03.jpg", w: 1800 },

  // Projects — modüler ünite
  { from: "26.jpg", to: "projects/moduler-unite-01.jpg", w: 1800 },
  { from: "25.jpg", to: "projects/moduler-unite-02.jpg", w: 1800 },

  // Projects — villa doğrama
  { from: "61.jpg", to: "projects/villa-dograma-01.jpg", w: 1800 },
  { from: "62.jpg", to: "projects/villa-dograma-02.jpg", w: 1800 },
  { from: "70.jpg", to: "projects/villa-dograma-03.jpg", w: 1800 },

  // Projects — cam korkuluk
  { from: "46.jpg", to: "projects/cam-korkuluk-01.jpg", w: 1800 },
  { from: "51.jpg", to: "projects/cam-korkuluk-02.jpg", w: 1800 },

  // Projects — özel pencere
  { from: "19.jpg", to: "projects/ozel-pencere-01.jpg", w: 1800 },
];

const dirs = new Set(jobs.map((j) => path.dirname(path.join(ROOT, j.to))));
for (const d of dirs) await mkdir(d, { recursive: true });

let ok = 0;
for (const job of jobs) {
  const input = path.join(SRC, job.from);
  const output = path.join(ROOT, job.to);
  await sharp(input)
    .rotate()
    .resize({ width: job.w, withoutEnlargement: true })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(output);
  ok++;
  console.log("OK", job.to);
}
console.log("DONE", ok);
