// One-off: client photos from veon/research/img -> public/img (WebP, several widths).
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, "../../veon/research/img");
const OUT = path.resolve(here, "../public/img");

const jobs = [
  { src: "830872609_1808189757336469_8736543293582183291_n.jpg", name: "hero", widths: [960, 1440, 2048], q: 72 },
  { src: "830872609_1808189757336469_8736543293582183291_n.jpg", name: "hero-m", crop: { left: 0, top: 0, width: 1234, height: 1542 }, widths: [480, 800, 1234], q: 70 },
  { src: "DSC0700-2-1050x525.jpg", name: "zima", widths: [640, 1050], q: 74 },
  { src: "Свадьба-июль-2-of-2-2-1050x525.jpg", name: "vesillia", widths: [640, 1050], q: 74 },
  { src: "20170729-21DSC_0662-1050x525.jpg", name: "nastyl", widths: [640, 1050], q: 74 },
  { src: "2120180916_181749-1050x525.jpg", name: "bereh", widths: [640, 1050], q: 74 },
  { src: "puschalogo3.png", name: "logo", widths: [210], q: 90 },
];

for (const j of jobs) {
  for (const w of j.widths) {
    let img = sharp(path.join(SRC, j.src));
    if (j.crop) img = img.extract(j.crop);
    const info = await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: j.q }).toFile(path.join(OUT, `${j.name}-${w}.webp`));
    console.log(`${j.name}-${w}.webp`, info.width, info.height, info.size);
  }
}
