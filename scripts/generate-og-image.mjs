// Einmaliges Skript: erzeugt das Open-Graph-Vorschaubild (1200x630) aus einem
// vorhandenen Hausfoto. Erneut ausführen mit:  node scripts/generate-og-image.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(__dirname, "../src/assets/haus-blumen.jpg");
const OUTPUT = resolve(__dirname, "../public/og-image.jpg");

await sharp(SOURCE)
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(OUTPUT);

console.log(`OG-Bild erstellt: ${OUTPUT}`);
