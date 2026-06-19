// Prerendering: rendert die gebaute SPA headless und schreibt pro Route eine
// statische index.html mit fertigem <head> (Meta/OG) + sichtbarem Inhalt.
// So sehen auch Social-Crawler (WhatsApp, Facebook, X) und einfache Bots echten Inhalt.
// Voraussetzung: vorher `vite build` (dist/ muss existieren).
// Ausführen: node scripts/prerender.mjs   (oder via `npm run build:static`)
import sirv from "sirv";
import { createServer } from "node:http";
import puppeteer from "puppeteer";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "../dist");
const PORT = 41789;

// Indexierbare Routen (404 wird bewusst nicht prerendert)
const ROUTES = [
  "/",
  "/haeuser",
  "/ausstattung",
  "/preise",
  "/verfuegbarkeit",
  "/lage",
  "/faq",
  "/kontakt",
  "/impressum",
  "/datenschutz",
];

// Saubere Build-Shell EINMALIG einlesen (leerer #root) – wird allen Routen
// ausgeliefert, damit React korrekt rendert (kein Markup im #root → kein Fehler #299).
const shell = await readFile(join(DIST, "index.html"), "utf8");

const assets = sirv(DIST, { dev: false });
const server = createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];
  const isAsset = url !== "/" && /\.[a-zA-Z0-9]+$/.test(url);
  if (isAsset) {
    assets(req, res, () => {
      res.statusCode = 404;
      res.end("Not found");
    });
  } else {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(shell);
  }
});
await new Promise((r) => server.listen(PORT, r));
console.log(`Statischer Server auf http://localhost:${PORT}`);

const browser = await puppeteer.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
  for (const route of ROUTES) {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${PORT}${route}`, {
      waitUntil: "networkidle0",
      timeout: 60000,
    });
    // Warten, bis React gerendert hat und react-helmet-async den Titel gesetzt hat
    await page
      .waitForFunction(
        () =>
          document.title.length > 0 &&
          (document.querySelector("#root")?.children.length ?? 0) > 0,
        { timeout: 15000 }
      )
      .catch(() => console.warn(`  ⚠ Timeout beim Warten auf Render: ${route}`));

    const html = await page.evaluate(() => "<!DOCTYPE html>\n" + document.documentElement.outerHTML);

    const outDir = route === "/" ? DIST : join(DIST, route);
    await mkdir(outDir, { recursive: true });
    await writeFile(join(outDir, "index.html"), html, "utf8");
    console.log(`✓ prerendered ${route}`);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}

console.log("\nPrerendering abgeschlossen.");
