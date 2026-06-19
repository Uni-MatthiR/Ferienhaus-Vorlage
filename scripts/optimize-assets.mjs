// Komprimiert & verkleinert die Quellbilder in src/assets EINMALIG in-place.
// Originale sind über die Git-Historie wiederherstellbar.
// Ausführen mit:  node scripts/optimize-assets.mjs
import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve, extname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = resolve(__dirname, "../src/assets");
const MAX_WIDTH = 2048; // ausreichend für Vollbild-Hero auf großen Displays
const JPEG_QUALITY = 80;

const fmt = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

let before = 0;
let after = 0;

const files = (await readdir(ASSETS_DIR)).filter((f) =>
  [".jpg", ".jpeg", ".png"].includes(extname(f).toLowerCase())
);

for (const file of files) {
  const path = join(ASSETS_DIR, file);
  const sizeBefore = (await stat(path)).size;
  before += sizeBefore;

  const img = sharp(path, { failOn: "none" });
  const meta = await img.metadata();
  const pipeline = img.rotate(); // EXIF-Orientierung anwenden
  if (meta.width && meta.width > MAX_WIDTH) {
    pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  const ext = extname(file).toLowerCase();
  const buffer =
    ext === ".png"
      ? await pipeline.png({ quality: 80, compressionLevel: 9, palette: true }).toBuffer()
      : await pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer();

  // Nur überschreiben, wenn tatsächlich kleiner
  if (buffer.length < sizeBefore) {
    const { writeFile } = await import("node:fs/promises");
    await writeFile(path, buffer);
    after += buffer.length;
    console.log(`✓ ${file}: ${fmt(sizeBefore)} → ${fmt(buffer.length)}`);
  } else {
    after += sizeBefore;
    console.log(`– ${file}: bereits optimal (${fmt(sizeBefore)})`);
  }
}

console.log(`\nGesamt: ${fmt(before)} → ${fmt(after)}  (${Math.round((1 - after / before) * 100)}% kleiner)`);
