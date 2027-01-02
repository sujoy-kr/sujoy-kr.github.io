import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { availableParallelism } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SHARE, shareSrc, sizedSrc, sizedWidths } from "../src/lib/image-sizes.mjs";

// Smaller copies of every project and design cover and open source picture, and a JPEG of every article cover for link previews,
// in public/images/sized/ (generated, not in git).
// The originals are only read.
const root = fileURLToPath(new URL("../", import.meta.url));
const json = (file) => JSON.parse(readFileSync(path.join(root, "src/data", file), "utf8"));
const covers = [
  ...Object.values(json("galleries.json")).map((g) => ({ src: g.thumbnail, width: g.thumbnailWidth })),
  ...json("designs.json").map((d) => d.thumbnail),
  ...json("contributions.json").map((c) => c.image),
];
const time = (file) => {
  const s = statSync(file);
  return Math.max(s.mtimeMs, s.ctimeMs);
};

const jobs = [];
for (const { src, width } of covers) {
  const file = path.join(root, "public", src);
  const actual = (await sharp(file).metadata()).width;
  if (actual !== width) throw new Error(`${src} is ${actual}px wide, but its data says ${width}px.`);
  for (const w of sizedWidths(width)) {
    const target = path.join(root, "public", sizedSrc(src, w));
    if (existsSync(target) && time(target) > time(file)) continue;
    jobs.push(async () => {
      mkdirSync(path.dirname(target), { recursive: true });
      await sharp(file).resize(w).webp({ quality: 80 }).toFile(target);
    });
  }
}
const articles = readdirSync(path.join(root, "public/articles")).filter((f) => f.endsWith(".webp") && !f.endsWith("-800.webp"));
for (const name of articles) {
  const file = path.join(root, "public/articles", name);
  const target = path.join(root, "public", shareSrc(`/articles/${name}`));
  if (existsSync(target) && time(target) > time(file)) continue;
  jobs.push(async () => {
    mkdirSync(path.dirname(target), { recursive: true });
    await sharp(file).resize(SHARE.width, SHARE.height).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(target);
  });
}
const made = jobs.length;
await Promise.all(
  Array.from({ length: Math.max(1, Math.min(4, availableParallelism() - 1)) }, async () => {
    for (let job; (job = jobs.shift()); ) await job();
  }),
);
console.log(`Sized ${covers.length + articles.length} covers (${made} files written).`);
