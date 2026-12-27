/** After `next build`: makes the small WebP copies that src/lib/image-loader.ts points to, so photos load fast and cost nothing. */
import { mkdir, readdir, readFile } from "node:fs/promises";
import sharp from "sharp";

const from = "out/_next/static/media";
const to = "out/photos";
const { small, screen } = JSON.parse(await readFile("src/config/photo-widths.json", "utf8"));

await mkdir(to, { recursive: true });
const photos = (await readdir(from)).filter((f) => f.endsWith(".jpg"));
await Promise.all(
  photos.flatMap((file) =>
    [...small, ...screen].map((width) =>
      sharp(`${from}/${file}`)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(`${to}/${file.slice(0, -4)}-${width}.webp`),
    ),
  ),
);
console.log(`Made ${photos.length * (small.length + screen.length)} photo copies in ${to}`);
