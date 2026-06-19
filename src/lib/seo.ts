// =============================================================================
//  ZENTRALE KONFIGURATION  ·  HIER ALLES ANPASSEN
// -----------------------------------------------------------------------------
//  Dies ist die einzige Quelle der Wahrheit für Name, Adresse, Kontakt & Domain.
//  Um aus diesem Template eine eigene Ferienhaus-Website zu machen, müssen in den
//  meisten Fällen nur die Werte in `BUSINESS` (unten) und `SITE_*` geändert werden.
// =============================================================================

/** Produktiv-Domain der Website (ohne Trailing-Slash). */
export const SITE_URL = "https://ferienhaus-anja.de";

/** Name der Unterkunft – erscheint im Titel, Footer, Header & in den Meta-Daten. */
export const SITE_NAME = "Ferienhaus Anja";

/** Pfad zum Open-Graph-Vorschaubild (liegt in /public). */
export const OG_IMAGE_PATH = "/og-image.jpg";

/** Gemeinsame Stammdaten – einzige Quelle der Wahrheit für Adresse/Kontakt/Geo. */
export const BUSINESS = {
  name: SITE_NAME,
  /** Inhaber:in bzw. Verantwortliche:r – wird im Impressum & Datenschutz genutzt. */
  owner: "Anja Mustermann",
  /** Vollständiger Anbietername für das Impressum. */
  legalName: "Anja Mustermann",
  street: "Ostseegasse 2",
  postalCode: "12345",
  city: "Schaboiz",
  region: "Schleswig-Holstein",
  country: "DE",
  /** Telefonnummer im internationalen Format für tel:-Links. */
  phone: "+491234567890",
  /** Telefonnummer für die Anzeige. */
  phoneDisplay: "01234 567890",
  email: "info@ferienhaus-anja.de",
  /** Geokoordinaten für Schema.org & Karten. */
  latitude: 54.1,
  longitude: 11.0,
} as const;

/** Adresse als einzeilige Zeichenkette, z. B. für Footer & Kontakt. */
export const addressLine = `${BUSINESS.street}, ${BUSINESS.postalCode} ${BUSINESS.city}`;

/** Baut aus einem Pfad eine absolute URL (Startseite ohne Trailing-Slash). */
export const absoluteUrl = (path: string): string =>
  `${SITE_URL}${path === "/" ? "" : path}`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: BUSINESS.street,
  addressLocality: BUSINESS.city,
  postalCode: BUSINESS.postalCode,
  addressRegion: BUSINESS.region,
  addressCountry: BUSINESS.country,
};

/**
 * Angereichertes VacationRental-Schema für die Startseite.
 * Schwerpunkt: hunde- und familienfreundlich (amenityFeature + petsAllowed).
 */
export const vacationRentalJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "VacationRental",
  name: BUSINESS.name,
  description:
    "Zwei hundefreundliche, familienfreundliche Ferienhäuser an der Ostsee – mit Sauna, eingezäuntem Garten, Terrasse und Strandnähe. Für bis zu 8 Personen.",
  url: SITE_URL,
  image: absoluteUrl(OG_IMAGE_PATH),
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: postalAddress,
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.latitude,
    longitude: BUSINESS.longitude,
  },
  petsAllowed: true,
  numberOfRooms: 3,
  occupancy: { "@type": "QuantitativeValue", maxValue: 8 },
  priceRange: "€€",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Hundefreundlich", value: true },
    { "@type": "LocationFeatureSpecification", name: "Eingezäunter Garten", value: true },
    { "@type": "LocationFeatureSpecification", name: "Familienfreundlich", value: true },
    { "@type": "LocationFeatureSpecification", name: "Kinderreisebett & Hochstuhl", value: true },
    { "@type": "LocationFeatureSpecification", name: "Sauna", value: true },
    { "@type": "LocationFeatureSpecification", name: "Terrasse", value: true },
    { "@type": "LocationFeatureSpecification", name: "WLAN (Glasfaser)", value: true },
    { "@type": "LocationFeatureSpecification", name: "PKW-Stellplatz", value: true },
    { "@type": "LocationFeatureSpecification", name: "Strandnähe (5 Min. zu Fuß)", value: true },
  ],
  containedInPlace: {
    "@type": "Place",
    name: `${BUSINESS.city} an der Ostsee`,
  },
});

/** FAQPage-Schema aus Frage/Antwort-Paaren (für FAQ-Rich-Snippets). */
export const faqPageJsonLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

/** BreadcrumbList-Schema für Unterseiten. */
export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
