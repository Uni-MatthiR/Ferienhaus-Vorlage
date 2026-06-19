import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { breadcrumbJsonLd } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

const seasons = [
  {
    name: "Spätwinter",
    period: "06.01. – 12.04.2025",
    minNights: 6,
    price12: "100,00 €",
    price34: "130,00 €",
    highlight: false,
  },
  {
    name: "Frühsommer",
    period: "12.04. – 29.06.2025",
    minNights: 7,
    price12: "120,00 €",
    price34: "150,00 €",
    highlight: false,
  },
  {
    name: "Hauptsaison",
    period: "29.06. – 07.09.2025",
    minNights: 7,
    price12: "180,00 €",
    price34: "210,00 €",
    highlight: true,
  },
  {
    name: "Spätsommer",
    period: "07.09. – 30.09.2025",
    minNights: 7,
    price12: "120,00 €",
    price34: "150,00 €",
    highlight: false,
  },
  {
    name: "Frühwinter",
    period: "30.09. – 20.12.2025",
    minNights: 6,
    price12: "100,00 €",
    price34: "130,00 €",
    highlight: false,
  },
  {
    name: "Silvester",
    period: "20.12.2025 – 04.01.2026",
    minNights: 5,
    price12: "180,00 €",
    price34: "210,00 €",
    highlight: true,
  },
];

const extras = [
  "Jede weitere Person: 15,00 € pro Nacht",
  "Ab 3 Personen gilt automatisch der Preis für 3–4 Personen",
  "Hund: 9,00 € pro Nacht",
  "Endreinigung: einmalig 150,00 €",
  "Sauna: gegen Gebühr",
  "Waschmaschine & Trockner: gegen Gebühr",
  "Kinderreisebett & Hochstuhl: kostenlos auf Anfrage",
];

const PreisePage = () => {
  return (
    <>
      <SEO
        title="Preise & Saisonübersicht · Ferienhaus Anja mit Hund"
        description="Transparente Saisonpreise pro Nacht für unsere Ferienhäuser – inkl. Hund (9 €/Nacht), Endreinigung & Zusatzleistungen. Kinderreisebett & Hochstuhl kostenlos."
        path="/preise"
        jsonLd={breadcrumbJsonLd([
          { name: "Startseite", path: "/" },
          { name: "Preise", path: "/preise" },
        ])}
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Preise & Leistungen
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              Transparente, saisonale Preise – pro Nacht und Haus. Beide Häuser haben identische Preise.
            </p>
          </div>
        </section>

        {/* Pricing Table */}
        <section className="section-padding">
          <div className="container-narrow max-w-5xl">
            {/* Desktop Table */}
            <div className="hidden md:block bg-card rounded-2xl shadow-card overflow-hidden">
              <div className="grid grid-cols-5 gap-0">
                <div className="p-5 bg-secondary font-display font-semibold text-foreground text-sm">Saison</div>
                <div className="p-5 bg-secondary font-display font-semibold text-foreground text-sm">Zeitraum</div>
                <div className="p-5 bg-secondary font-display font-semibold text-foreground text-sm text-center">Min. Nächte</div>
                <div className="p-5 bg-secondary font-display font-semibold text-foreground text-sm text-center">1–2 Pers. <span className="text-muted-foreground font-body font-normal">/Nacht</span></div>
                <div className="p-5 bg-secondary font-display font-semibold text-foreground text-sm text-center">3–4 Pers. <span className="text-muted-foreground font-body font-normal">/Nacht</span></div>
                {seasons.map((s) => (
                  <div key={s.name} className="contents">
                    <div className={`p-5 border-t border-border font-display font-medium text-sm ${s.highlight ? "text-primary" : "text-foreground"}`}>{s.name}</div>
                    <div className="p-5 border-t border-border text-muted-foreground font-body text-sm">{s.period}</div>
                    <div className="p-5 border-t border-border text-center font-body text-sm text-foreground">{s.minNights}</div>
                    <div className="p-5 border-t border-border text-center font-display text-lg font-semibold text-foreground">{s.price12}</div>
                    <div className="p-5 border-t border-border text-center font-display text-lg font-semibold text-foreground">{s.price34}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {seasons.map((s) => (
                <div key={s.name} className={`bg-card rounded-2xl p-6 shadow-card ${s.highlight ? "ring-2 ring-primary" : ""}`}>
                  <p className={`font-display font-semibold text-lg ${s.highlight ? "text-primary" : "text-foreground"}`}>{s.name}</p>
                  <p className="text-muted-foreground font-body text-sm mb-1">{s.period}</p>
                  <p className="text-muted-foreground font-body text-xs mb-4">Mind. {s.minNights} Nächte</p>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground font-body">1–2 Personen</p>
                      <p className="font-display text-2xl font-semibold text-foreground">{s.price12}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-body">3–4 Personen</p>
                      <p className="font-display text-2xl font-semibold text-foreground">{s.price34}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Extras */}
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow max-w-3xl text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">Zusätzliche Informationen</h2>
            <p className="text-muted-foreground font-body text-lg mb-10">Alle wichtigen Details zu den Preisen auf einen Blick.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto">
              {extras.map((item) => (
                <div key={item} className="flex items-center gap-3 font-body text-sm text-foreground">
                  <Check className="w-5 h-5 text-sage-dark shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-narrow text-center">
            <h2 className="font-display text-3xl font-semibold text-foreground mb-4">Ihr Wunschtermin ist frei?</h2>
            <p className="text-muted-foreground font-body text-lg mb-8">Prüfen Sie die Verfügbarkeit oder senden Sie uns direkt Ihre Anfrage – wir melden uns schnellstmöglich.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/kontakt">
                <Button variant="hero" size="xl">
                  Buchungsanfrage senden
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/verfuegbarkeit">
                <Button variant="outline" size="xl">Verfügbarkeit prüfen</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default PreisePage;