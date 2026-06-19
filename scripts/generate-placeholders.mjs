// Erzeugt neutrale Platzhalter-Bilder für dieses Template (Foto-Slots, Favicon,
// OG-Bild). Echte Fotos einfach mit gleichem Dateinamen in src/assets ablegen.
// Ausführen mit:  node scripts/generate-placeholders.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";
import { writeFile } from "node:fs/promises";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ASSETS = resolve(__dirname, "../src/assets");
const PUBLIC = resolve(__dirname, "../public");

// Foto-Slots: Dateiname → Beschriftung (was an diese Stelle gehört).
const ASSET_LABELS = {
  "bad-sauna.jpg": "Badezimmer mit Sauna",
  "dog-beach.jpg": "Hund am Strand",
  "esszimmer.jpg": "Esszimmer",
  "flur-eingang.jpg": "Flur / Eingang",
  "front-nice.jpg": "Ferienhaus · Frontansicht",
  "fruehstueck-terrasse.jpg": "Frühstück auf der Terrasse",
  "fruehstueck-veranda.jpg": "Frühstück auf der Veranda",
  "garten.jpg": "Eingezäunter Garten",
  "haengematten-seebruecke.jpg": "Hängematten an der Seebrücke",
  "haus-abendhimmel.jpg": "Haus im Abendhimmel",
  "haus-blumen.jpg": "Ferienhaus mit Garten",
  "haus-eingang.jpg": "Eingangsbereich",
  "haus-garten-terrasse.jpg": "Garten & Terrasse",
  "hero-beach.jpg": "Ostseestrand",
  "house-nord.jpg": "Haus Nord",
  "house-sued.jpg": "Haus Süd",
  "hundestrand.jpg": "Hundestrand",
  "interior-bedroom.jpg": "Schlafzimmer",
  "interior-kitchen.jpg": "Küche",
  "interior-living.jpg": "Wohnzimmer",
  "kueste-weg.jpg": "Küstenweg",
  "haus-nord-front.png": "Haus Nord · Außenansicht",
  "haus-sued-front.jpg": "Haus Süd · Außenansicht",
  "sauna.jpg": "Sauna",
  "seebruecke-abend.jpg": "Seebrücke am Abend",
  "seebruecke-nacht.jpg": "Seebrücke bei Nacht",
  "sonnenuntergang.jpg": "Sonnenuntergang",
  "strand-gegenlicht.jpg": "Strand im Gegenlicht",
  "strand-koerbe.jpg": "Strandkörbe",
  "strand-volleyball.jpg": "Beachvolleyball",
  "treppe.jpg": "Treppe ins Obergeschoss",
};

// Coastal-Farbverläufe – pro Bild leicht variiert.
const GRADIENTS = [
  ["#2c6a96", "#7fb0cf"],
  ["#3b7d8c", "#9ec9c2"],
  ["#5b8aa6", "#cfe0e6"],
  ["#6e93a3", "#e7ddca"],
  ["#2f5d73", "#a8c4cf"],
  ["#4a7a8c", "#d8c9a8"],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function photoSvg(label, w, h, idx) {
  const [c1, c2] = GRADIENTS[idx % GRADIENTS.length];
  const cx = w / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <g fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="${Math.round(w / 220)}" stroke-linejoin="round" stroke-linecap="round">
    <path d="M ${cx - w * 0.09} ${h * 0.4} L ${cx} ${h * 0.31} L ${cx + w * 0.09} ${h * 0.4} Z"/>
    <rect x="${cx - w * 0.07}" y="${h * 0.4}" width="${w * 0.14}" height="${h * 0.13}"/>
  </g>
  <text x="50%" y="${h * 0.66}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w / 26)}" font-weight="700" fill="#ffffff">${esc(label)}</text>
  <text x="50%" y="${h * 0.73}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w / 52)}" letter-spacing="3" fill="#ffffff" fill-opacity="0.8">FOTO-PLATZHALTER · FERIENHAUS ANJA</text>
</svg>`;
}

function iconSvg(size) {
  const s = size;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2c6a96"/>
      <stop offset="100%" stop-color="#1d4a6b"/>
    </linearGradient>
  </defs>
  <rect width="${s}" height="${s}" rx="${s * 0.22}" fill="url(#g)"/>
  <g fill="none" stroke="#f8f4ed" stroke-width="${s * 0.06}" stroke-linejoin="round" stroke-linecap="round">
    <path d="M ${s * 0.25} ${s * 0.5} L ${s * 0.5} ${s * 0.27} L ${s * 0.75} ${s * 0.5} Z"/>
    <rect x="${s * 0.31} " y="${s * 0.5}" width="${s * 0.38}" height="${s * 0.27}"/>
  </g>
</svg>`;
}

let count = 0;

// 1) Foto-Platzhalter in src/assets
for (const [file, label] of Object.entries(ASSET_LABELS)) {
  const isPng = file.toLowerCase().endsWith(".png");
  const svg = Buffer.from(photoSvg(label, 1600, 1067, count));
  const pipeline = sharp(svg);
  const buf = isPng
    ? await pipeline.png().toBuffer()
    : await pipeline.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  await writeFile(join(ASSETS, file), buf);
  count++;
  console.log(`✓ assets/${file}`);
}

// 2) Open-Graph-Bild (1200x630)
await sharp(Buffer.from(photoSvg("Ferienhaus Anja", 1200, 630, 0)))
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(PUBLIC, "og-image.jpg"));
console.log("✓ public/og-image.jpg");

// 3) Favicons / App-Icons (PNG)
const PNG_ICONS = [
  ["favicon-96x96.png", 96],
  ["apple-touch-icon.png", 180],
  ["web-app-manifest-192x192.png", 192],
  ["web-app-manifest-512x512.png", 512],
];
for (const [file, size] of PNG_ICONS) {
  await sharp(Buffer.from(iconSvg(size))).png().toFile(join(PUBLIC, file));
  console.log(`✓ public/${file}`);
}

// 4) favicon.ico (als PNG-Daten – von modernen Browsern akzeptiert)
await sharp(Buffer.from(iconSvg(48))).png().toFile(join(PUBLIC, "favicon.ico"));
console.log("✓ public/favicon.ico");

// 5) favicon.svg
await writeFile(join(PUBLIC, "favicon.svg"), iconSvg(64), "utf8");
console.log("✓ public/favicon.svg");

console.log(`\nFertig: ${count} Foto-Platzhalter + Icons erzeugt.`);
