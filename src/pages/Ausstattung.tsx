import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { breadcrumbJsonLd } from "@/lib/seo";
import { Wifi, Tv, Utensils, Flame, TreePine, Car, Dog, Waves, Bed, Bath, Baby, Shirt, Music, Disc, Armchair, Network } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { housePhotos } from "@/data/galleryImages";

const categories = [
  {
    title: "Erdgeschoss",
    items: [
      { icon: Tv, text: "Wohnzimmer mit Flachbild-TV (119 cm)" },
      { icon: Disc, text: "DVD-Player & Stereoanlage" },
      { icon: Utensils, text: "Separate, hochwertige Küche" },
      { icon: Utensils, text: "Geschirrspülmaschine, Backofen, Mikrowelle" },
      { icon: Bath, text: "Badezimmer mit Dusche/WC" },
      { icon: Flame, text: "Sauna (gegen Gebühr)" },
      { icon: TreePine, text: "Zugang zur Terrasse und Garten" },
    ],
  },
  {
    title: "Obergeschoss / Schlafzimmer",
    items: [
      { icon: Bed, text: "Schlafzimmer 1: 3 Betten (1,00 × 2,00 m)" },
      { icon: Bed, text: "Schlafzimmer 2: 2 Betten (1,00 × 2,00 m)" },
      { icon: Bed, text: "Balkonzimmer: 1 Doppelbett (2 × 1,00 × 2,00 m)" },
      { icon: Bed, text: "Schlafkoje (1,00 × 1,90 m) mit Fenster" },
      { icon: Bath, text: "Bad mit Badewanne/Dusche, WC, Waschbecken" },
      { icon: Shirt, text: "Waschmaschine & Trockner (gegen Gebühr)" },
      { icon: Baby, text: "Kinderreisebett & Hochstuhl kostenlos" },
    ],
  },
  {
    title: "Außenbereich",
    items: [
      { icon: TreePine, text: "Eingezäunter Garten mit Holzterrasse" },
      { icon: Armchair, text: "Große Terrassen mit Stühlen und Liegen" },
      { icon: TreePine, text: "Grillplatz mit Tisch und Gartensesseln" },
      { icon: TreePine, text: "Veranda im Eingangsbereich" },
      { icon: TreePine, text: "Balkon am Elternschlafzimmer" },
      { icon: Car, text: "PKW-Stellplatz auf dem Grundstück" },
      { icon: Dog, text: "Hunde willkommen (eingezäunter Garten)" },
      { icon: Waves, text: "Strand in 5 Min. zu Fuß" },
    ],
  },
  {
    title: "Konnektivität",
    items: [
      { icon: Wifi, text: "Glasfaseranschluss: 250 Mbit/s ↓ / 50 Mbit/s ↑" },
      { icon: Network, text: "LAN-Zugänge in beiden Wohnzimmern" },
    ],
  },
];

const AusstattungPage = () => {
  return (
    <>
      <SEO
        title="Ausstattung – Sauna, Küche & eingezäunter Garten | Ferienhaus Anja"
        description="Die komplette Ausstattung beider Ferienhäuser: 3 Schlafzimmer, 2 Bäder, Sauna, Glasfaser-WLAN, eingezäunter Garten für Hunde, Kinderreisebett & Hochstuhl kostenlos."
        path="/ausstattung"
        jsonLd={breadcrumbJsonLd([
          { name: "Startseite", path: "/" },
          { name: "Ausstattung", path: "/ausstattung" },
        ])}
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Ausstattung
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              Skandinavischer Stil, praktisch eingerichtet – auf gut 100 m² Wohnfläche 
              finden bis zu 8 Personen komfortabel Platz.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {categories.map((cat, catIdx) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                >
                  <h2 className="font-display text-xl font-semibold text-foreground mb-6">{cat.title}</h2>
                  <ul className="space-y-4">
                    {cat.items.map((item) => (
                      <li key={item.text} className="flex items-center gap-3 font-body text-sm text-foreground">
                        <div className="w-8 h-8 rounded-lg bg-ocean/10 flex items-center justify-center shrink-0">
                          <item.icon className="w-4 h-4 text-primary" />
                        </div>
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Galerie - Eindrücke der Häuser */}
        <section className="section-padding">
          <div className="container-narrow">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-6 text-center">Einblicke in unsere Häuser</h2>
            <div className="columns-2 md:columns-3 gap-3 space-y-3">
              {housePhotos.map((img) => (
                <img key={img.alt} src={img.src} alt={img.alt} className="rounded-xl w-full object-contain break-inside-avoid" loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-sand-gradient text-center">
          <div className="container-narrow">
            <h2 className="font-display text-3xl font-semibold text-foreground mb-4">Überzeugt?</h2>
            <p className="text-muted-foreground font-body text-lg mb-8">Sichern Sie sich Ihren Wunschtermin in Haus Nord oder Haus Süd.</p>
            <Link to="/kontakt">
              <Button variant="hero" size="xl">Buchungsanfrage senden</Button>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default AusstattungPage;