# Ferienhaus-Website – Template

Ein anpassbares Website-Template für Ferienhäuser & Ferienwohnungen an der
Ostsee (oder anderswo). Mehrseitige Website mit Startseite, Häuser-, Ausstattungs-,
Preis-, Verfügbarkeits-, Lage-, FAQ-, Kontakt- sowie Impressum- und
Datenschutz-Seite. SEO- und Social-Media-optimiert (Meta-Tags, Open Graph,
strukturierte Daten, Sitemap, Prerendering).

Das Demo ist mit generischen Inhalten gefüllt („Ferienhaus Anja“, Schaboiz an
der Ostseegasse 2). Diese können einfach durch eigene Inhalte ersetzt werden.

## Schnellstart

Voraussetzung: [Node.js](https://nodejs.org) & npm.

```sh
# Abhängigkeiten installieren
npm install

# Entwicklungsserver mit Live-Reload starten
npm run dev

# Produktions-Build erstellen
npm run build

# Statischer Build inkl. Prerendering (für Social-Crawler & SEO)
npm run build:static

# Build lokal vorschauen
npm run preview
```

## Eigene Inhalte einpflegen

Das Template ist so aufgebaut, dass die wichtigsten Daten an wenigen zentralen
Stellen liegen:

| Was | Wo |
| --- | --- |
| Name, Adresse, Telefon, E-Mail, Domain, Geo-Koordinaten | [`src/lib/seo.ts`](src/lib/seo.ts) → `BUSINESS` & `SITE_*` |
| Texte der einzelnen Seiten | `src/pages/*.tsx` |
| Wiederverwendete Abschnitte (Hero, Footer, Teaser …) | `src/components/*.tsx` |
| Galerie-Bilder & Alt-Texte | [`src/data/galleryImages.ts`](src/data/galleryImages.ts) |
| Fotos | `src/assets/` (Dateinamen beibehalten oder Importe anpassen) |
| Favicon, OG-Bild, Web-Manifest | `public/` |
| Belegungskalender (Google Calendar) | [`src/components/AvailabilityCalendar.tsx`](src/components/AvailabilityCalendar.tsx) → `API_KEY` & `CALENDARS` |
| Impressum & Datenschutz | `src/pages/Impressum.tsx`, `src/pages/Datenschutz.tsx` |
| Sitemap & robots | `public/sitemap.xml`, `public/robots.txt` |

> **Wichtig:** Vor dem Live-Gang Impressum und Datenschutzerklärung mit den
> echten, rechtlich erforderlichen Angaben füllen und die Platzhalter-Fotos
> durch eigene Bilder ersetzen.

### Belegungskalender

Der Kalender auf der Verfügbarkeits-Seite kann optional an öffentliche
Google-Kalender (einer pro Haus) angebunden werden. Ohne hinterlegten API-Key /
Kalender-ID werden alle Tage als „frei“ angezeigt. Die Konfiguration erfolgt in
[`src/components/AvailabilityCalendar.tsx`](src/components/AvailabilityCalendar.tsx).

## Technologie

- [Vite](https://vitejs.dev)
- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- [React Router](https://reactrouter.com)
- [react-helmet-async](https://github.com/staylor/react-helmet-async) für SEO-Meta-Tags
