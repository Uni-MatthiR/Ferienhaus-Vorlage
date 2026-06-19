import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { breadcrumbJsonLd, BUSINESS, addressLine } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Clock, ShoppingBag, TreePine, Waves, Bike, UtensilsCrossed, Anchor } from "lucide-react";
import { motion } from "framer-motion";
import strandKoerbe from "@/assets/strand-koerbe.jpg";
import kuesteWeg from "@/assets/kueste-weg.jpg";
import haengemattenSeebruecke from "@/assets/haengematten-seebruecke.jpg";
import seebrueckeNacht from "@/assets/seebruecke-nacht.jpg";
import strandGegenlicht from "@/assets/strand-gegenlicht.jpg";
import hundestrand from "@/assets/hundestrand.jpg";
import strandVolleyball from "@/assets/strand-volleyball.jpg";
import seebrueckeAbend from "@/assets/seebruecke-abend.jpg";
import sonnenuntergang from "@/assets/sonnenuntergang.jpg";

const LagePage = () => {
  return (
    <>
      <SEO
        title="Lage & Umgebung · Schaboiz mit Hund & Familie"
        description="Nur 5 Min. zum Strand: zwei Hundestrände, Seebrücke, Spielplätze, Disc-Golf & Wassersport. Familien- und hundefreundlicher Urlaubsort an der Ostsee."
        path="/lage"
        imageAlt="Strandkörbe und Seebrücke in Schaboiz an der Ostsee"
        jsonLd={breadcrumbJsonLd([
          { name: "Startseite", path: "/" },
          { name: "Lage & Umgebung", path: "/lage" },
        ])}
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Lage & Umgebung
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              {addressLine} – ein charmanter Badeort an der Ostseeküste.
            </p>
          </div>
        </section>

        {/* Umgebungs-Galerie */}
        <section className="section-padding">
          <div className="container-narrow">
            <div className="text-center mb-6">
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-2">Schaboiz an der Ostsee</h2>
              <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
                Breiter Sandstrand, beeindruckende Seebrücke und herrliche Natur –
                perfekt für Familien, Hundebesitzer und Erholungssuchende.
              </p>
            </div>
            <div className="columns-2 md:columns-3 gap-3 space-y-3">
              {[
                { src: strandKoerbe, alt: "Strandkörbe mit Seebrücke" },
                { src: kuesteWeg, alt: "Küstenweg am Strand" },
                { src: haengemattenSeebruecke, alt: "Hängematten an der Seebrücke" },
                { src: seebrueckeNacht, alt: "Seebrücke bei Nacht" },
                { src: strandGegenlicht, alt: "Strand im Gegenlicht" },
                { src: hundestrand, alt: "Hundestrand" },
                { src: strandVolleyball, alt: "Strand mit Beachvolleyball" },
                { src: seebrueckeAbend, alt: "Seebrücke am Abend" },
                { src: sonnenuntergang, alt: "Sonnenuntergang über der Ostsee" },
              ].map((img) => (
                <img key={img.alt} src={img.src} alt={img.alt} className="rounded-xl w-full object-contain break-inside-avoid" loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        {/* Highlights & Tipps */}
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-3 text-center">Highlights & Tipps</h2>
            <p className="text-muted-foreground font-body text-base max-w-2xl mx-auto text-center mb-10">
              Schaboiz bietet weit mehr als nur Strand – hier einige unserer Empfehlungen.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Seebrücke", text: "Die Seebrücke ist abends in wechselnden Farben beleuchtet – ein echtes Highlight für Spaziergänge bei Nacht." },
                { title: "Veranstaltungen", text: "Buntes Veranstaltungsprogramm über die ganze Saison hinweg – von Konzerten bis Kunsthandwerkermärkten." },
                { title: "Gastronomie", text: "Vielseitige Gastronomie im Ort – von Fischbrötchen über Crêpes bis hin zu gehobener Küche." },
                { title: "Wassersportzentrum", text: "Ein Wassersportzentrum im Ort, in dem man Segeln lernen und surfen kann." },
                { title: "Disc-Golf", text: "Eine großzügige Disc-Golf-Anlage – in der Hauptsaison mit kostenlosen Schnupperkursen." },
                { title: "Minigolf & Tennis", text: "Minigolf und Tennisplätze für sportliche Abwechslung im Urlaub." },
                { title: "Für Kinder", text: "Spielplätze für die Kleinen, Skaterbahn und Basketballplatz für die Größeren, plus ein Heckenlabyrinth als besonderes Erlebnis." },
                { title: "Hundestrände", text: "Zwei Hundestrände mit schönem Sandstrand und Strandkorbverleih – ideal für Urlaub mit Vierbeinern." },
                { title: "Naturwald", text: "Norddeutscher Mischwald direkt nebenan – mit Wildgehege, Seerosenteich und Hundeauslaufwiese." },
                { title: "Einkaufen", text: "Ein Supermarkt für den täglichen Bedarf, dazu ein Kaufhaus für alles, was man im Urlaub sonst noch braucht." },
                { title: "Radwege", text: "Hervorragende Radwege entlang der Küste in beide Richtungen." },
                { title: "Tagesausflug", text: "Die nahe gelegene Ostseeinsel ist mit dem Auto schnell erreichbar und eignet sich hervorragend für einen schönen Tagesausflug." },
              ].map((item) => (
                <div key={item.title} className="bg-background rounded-xl p-5 shadow-soft">
                  <h3 className="font-display text-base font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Familien & Kinder */}
        <section className="section-padding">
          <div className="container-narrow max-w-3xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Familienfreundlich & hundefreundlich
            </h2>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-4">
              Familien mit Kindern sind bei uns herzlich willkommen. Schaboiz ist ein sehr familienfreundlicher
              Ort, der sowohl für Kinder als auch für Hunde ideal ist.
            </p>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-6">
              Zusätzlich gibt es zwei Hundestrände mit schönem Sandstrand und Strandkorbverleih.
              Der eingezäunte Garten bietet Hunden sicheren Auslauf. Kinderreisebett und Hochstuhl
              stellen wir kostenlos zur Verfügung.
            </p>
            <Link to="/faq">
              <Button variant="outline" size="lg">Antworten auf häufige Fragen</Button>
            </Link>
          </div>
        </section>

        {/* Lage & Anfahrt */}
        <section className="section-padding">
          <div className="container-narrow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-3">Anfahrt & Umgebung</h2>
                <p className="text-muted-foreground font-body text-base leading-relaxed mb-5">
                  Schaboiz liegt direkt an der Ostseeküste.
                  Wald, Strand, Geschäfte und Promenade sind
                  von unseren Häusern bequem zu Fuß erreichbar.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { icon: Waves, text: "Strand fußläufig erreichbar" },
                    { icon: Anchor, text: "Seebrücke & Promenade zu Fuß" },
                    { icon: TreePine, text: "Wald direkt nebenan" },
                    { icon: ShoppingBag, text: "Supermarkt & Kaufhaus im Ort" },
                    { icon: UtensilsCrossed, text: "Restaurants im Ort" },
                    { icon: Bike, text: "Radwege an der Küste" },
                    { icon: MapPin, text: "Nachbarort: ca. 10 Min." },
                    { icon: Clock, text: "Nächste Großstadt: ca. 1,5 Std." },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-3 font-body text-sm text-foreground">
                      <item.icon className="w-5 h-5 text-primary shrink-0" />
                      {item.text}
                    </div>
                  ))}
                </div>
                <Link to="/kontakt">
                  <Button variant="hero" size="lg">Jetzt Urlaub planen</Button>
                </Link>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden aspect-square shadow-medium"
              >
                {/* TODO: Karte anpassen – Adresse als Suchbegriff in der q=…-URL eintragen. */}
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(addressLine)}&z=12&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title={`Karte – ${BUSINESS.city}`}
                />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default LagePage;