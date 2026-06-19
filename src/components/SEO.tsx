import { Helmet } from "react-helmet-async";
import { SITE_NAME, OG_IMAGE_PATH, absoluteUrl, SITE_URL } from "@/lib/seo";

type JsonLd = Record<string, unknown>;

interface SEOProps {
  /** Vollständiger <title> der Seite. */
  title: string;
  /** Meta-Description (~150–160 Zeichen). */
  description: string;
  /** Pfad der Route, z. B. "/haeuser" – für Canonical & og:url. */
  path: string;
  /** Optionales Vorschaubild (Pfad oder absolute URL); Standard: og-image.jpg. */
  image?: string;
  imageAlt?: string;
  /** og:type, Standard "website". */
  type?: "website" | "article";
  /** true → noindex,follow (z. B. 404, rechtliche Seiten). */
  noindex?: boolean;
  /** Optionale strukturierte Daten (ein Objekt oder mehrere). */
  jsonLd?: JsonLd | JsonLd[];
  /** Optionales Bild, das als LCP vorgeladen werden soll (absolute/relative URL). */
  preloadImage?: string;
}

const toAbsolute = (value: string) =>
  value.startsWith("http") ? value : `${SITE_URL}${value.startsWith("/") ? "" : "/"}${value}`;

const SEO = ({
  title,
  description,
  path,
  image = OG_IMAGE_PATH,
  imageAlt,
  type = "website",
  noindex = false,
  jsonLd,
  preloadImage,
}: SEOProps) => {
  const url = absoluteUrl(path);
  const ogImage = toAbsolute(image);
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet prioritizeSeoTags>
      <html lang="de" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}
      />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="de_DE" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {preloadImage && <link rel="preload" as="image" href={toAbsolute(preloadImage)} />}

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
