import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { breadcrumbJsonLd } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Ruler, Dog, Flame, TreePine, Waves, Bed, Bath, Utensils, Tv, Wifi, Car } from "lucide-react";
import { motion } from "framer-motion";
import hausNordFront from "@/assets/haus-nord-front.png";
import hausSuedFront from "@/assets/haus-sued-front.jpg";
import { housePhotos } from "@/data/galleryImages";

const sharedDetails = [
  { icon: Users, text: "Bis zu 8 Personen" },
  { icon: Ruler, text: "ca. 100 m²" },
  { icon: Bed, text: "3 Schlafzimmer + Schlafkoje" },
  { icon: Bath, text: "2 Badezimmer" },
  { icon: Flame, text: "Sauna (gegen Gebühr)" },
  { icon: Dog, text: "Hundefreundlich" },
];

const HaeuserPage = () => {
  return (
    <>
      <SEO
        title="Unsere Ferienhäuser · Hundefreundlich an der Ostsee"
        description="Zwei nahezu identische Ferienhäuser, je ca. 100 m², 3 Schlafzimmer, Sauna & eingezäunter Garten. Hundefreundlich und ideal für Familien – bis zu 8 Personen."
        path="/haeuser"
        imageAlt="Haus Nord Außenansicht"
        jsonLd={breadcrumbJsonLd([
          { name: "Startseite", path: "/" },
          { name: "Unsere Häuser", path: "/haeuser" },
        ])}
      />
      <SiteHeader />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Unsere Ferienhäuser
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              Zwei Doppelhaushälften im skandinavischen Stil –
              beide im Aufbau nahezu identisch, mit eigenem Garten, Terrasse und Sauna.
            </p>
          </div>
        </section>

        {/* Haus Nord & Haus Süd side by side */}
        <section className="section-padding" aria-labelledby="houses-heading">
          <div className="container-narrow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Haus Nord */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card"
              >
                <img src={hausNordFront} alt="Haus Nord Außenansicht" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                <div className="p-5">
                  <p className="text-primary font-body text-xs tracking-widest uppercase mb-1">Skandinavisch & gemütlich</p>
                  <h2 id="haus-nord-heading" className="font-display text-xl md:text-2xl font-semibold text-foreground mb-2">Haus Nord</h2>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
                    Haus Nord empfängt Sie mit hellem, nordischem Design und einer warmen Atmosphäre.
                    Auf gut 100 m² finden bis zu 8 Personen komfortabel Platz.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {sharedDetails.map((item) => (
                      <div key={item.text} className="flex items-center gap-1.5 text-xs text-foreground font-body">
                        <item.icon className="w-3.5 h-3.5 text-primary" />
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Haus Süd */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card"
              >
                <img src={hausSuedFront} alt="Haus Süd Außenansicht" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                <div className="p-5">
                  <p className="text-primary font-body text-xs tracking-widest uppercase mb-1">Skandinavisch & gemütlich</p>
                  <h2 id="haus-sued-heading" className="font-display text-xl md:text-2xl font-semibold text-foreground mb-2">Haus Süd</h2>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
                    Haus Süd bietet ebenso großzügig Platz für bis zu 8 Personen.
                    Perfekt für Familien oder Freundesgruppen an der Ostsee.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {sharedDetails.map((item) => (
                      <div key={item.text} className="flex items-center gap-1.5 text-xs text-foreground font-body">
                        <item.icon className="w-3.5 h-3.5 text-primary" />
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <p className="text-muted-foreground font-body text-sm text-center mt-8 max-w-xl mx-auto">
              Beide Doppelhaushälften sind im Aufbau und in der Ausstattung nahezu identisch – 
              Sie können sich also ganz nach Verfügbarkeit für eines der beiden Häuser entscheiden.
            </p>
          </div>
        </section>

        {/* Shared amenities */}
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-3">Ausstattung beider Häuser</h2>
            <p className="text-muted-foreground font-body text-base max-w-xl mx-auto mb-10">
              Beide Ferienhäuser sind praktisch eingerichtet – im skandinavischen Stil.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Wifi, text: "WLAN (250 Mbit/s ↓ / 50 Mbit/s ↑)" },
                { icon: Tv, text: "Flachbild-TV" },
                { icon: Utensils, text: "Hochwertige Küche" },
                { icon: Flame, text: "Sauna" },
                { icon: TreePine, text: "Eingezäunter Garten" },
                { icon: Car, text: "PKW-Stellplatz" },
                { icon: Waves, text: "Strand in 5 Min. zu Fuß" },
                { icon: Dog, text: "Hundefreundlich" },
              ].map((item) => (
                <div key={item.text} className="flex flex-col items-center gap-2 p-3">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-body text-xs font-medium text-foreground">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/ausstattung">
                <Button variant="outline" size="lg">Alle Ausstattungsdetails ansehen</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Gallery strip - Häuser */}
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

        {/* Bottom CTAs */}
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center p-6">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-3">Verfügbarkeit prüfen</h2>
                <p className="text-muted-foreground font-body text-base mb-6">
                  Finden Sie Ihren Wunschtermin für Haus Nord oder Haus Süd.
                </p>
                <Link to="/verfuegbarkeit">
                  <Button variant="hero" size="lg">Verfügbarkeit prüfen</Button>
                </Link>
              </div>
              <div className="text-center p-6">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-3">Schaboiz an der Ostsee</h2>
                <p className="text-muted-foreground font-body text-base mb-6">
                  Strand, Seebrücke und Natur – entdecken Sie unseren Urlaubsort.
                </p>
                <Link to="/lage">
                  <Button variant="hero" size="lg">Fotos und Informationen</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default HaeuserPage;
