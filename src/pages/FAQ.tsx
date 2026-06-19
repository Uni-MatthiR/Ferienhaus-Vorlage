import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { breadcrumbJsonLd, faqPageJsonLd, BUSINESS } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqCategories = [
  {
    title: "Buchung & Anreise",
    faqs: [
      { q: "Wie buche ich ein Ferienhaus?", a: `Senden Sie uns eine Buchungsanfrage über das Kontaktformular, per E-Mail an ${BUSINESS.email} oder rufen Sie uns an unter ${BUSINESS.phoneDisplay}. Wir prüfen die Verfügbarkeit und melden uns schnellstmöglich.` },
      { q: "Wie lange ist der Mindestaufenthalt?", a: "Je nach Saison beträgt der Mindestaufenthalt 5 bis 7 Nächte. Details finden Sie auf unserer Preisseite." },
      { q: "Kann ich beide Häuser gleichzeitig buchen?", a: "Ja! Für größere Gruppen können beide Häuser zusammen gebucht werden – ideal für bis zu 16 Personen. Sollten Sie eine größere Gruppe sein, z.\u00A0B. 10 Personen, und etwas mehr Platz benötigen, können Sie uns per E-Mail anfragen. Es gibt die Option, einen kleinen Anbau dazu zu buchen – rufen Sie uns dafür einfach gerne an." },
      { q: "Sind Sie auf Buchungsportalen vertreten?", a: "Am einfachsten erreichen Sie uns direkt – per E-Mail oder Telefon. So sparen Sie Vermittlungsgebühren und wir können Ihre Wünsche persönlich berücksichtigen." },
    ],
  },
  {
    title: "Hunde & Haustiere",
    faqs: [
      { q: "Sind Hunde erlaubt?", a: "Ja, Hunde sind in beiden Häusern herzlich willkommen. Pro Hund berechnen wir 9,00 € pro Nacht." },
      { q: "Ist der Garten eingezäunt?", a: "Ja, beide Häuser verfügen über einen eingezäunten Garten, in dem Ihr Hund sicher spielen kann." },
      { q: "Gibt es Hundestrand in der Nähe?", a: "Ja, Schaboiz hat sogar zwei Hundestrände mit schönem Sandstrand und Strandkorbverleih – beide fußläufig erreichbar." },
    ],
  },
  {
    title: "Familien & Kinder",
    faqs: [
      { q: "Sind die Häuser kinderfreundlich?", a: "Familien mit Kindern sind bei uns herzlich willkommen! Schaboiz ist ein sehr familienfreundlicher Ort, der sowohl für Kinder als auch für Hunde ideal ist. Kinderreisebett und Hochstuhl stellen wir kostenlos zur Verfügung." },
      { q: "Was können Kinder in Schaboiz unternehmen?", a: "Es gibt Spielplätze für kleinere Kinder, eine Skaterbahn und einen Basketballplatz für größere Kinder, Minigolf, ein Heckenlabyrinth und natürlich den breiten Sandstrand mit Beachvolleyballfeldern. Außerdem gibt es ein Wassersportzentrum zum Segeln und Surfen lernen." },
    ],
  },
  {
    title: "Ausstattung & Service",
    faqs: [
      { q: "Wie groß sind die Häuser?", a: "Jedes Haus bietet gut 100 m² Wohnfläche mit 3 Schlafzimmern, einer zusätzlichen Schlafkoje, 2 Badezimmern und einer hochwertigen Küche." },
      { q: "Gibt es eine Waschmaschine?", a: "Ja, Waschmaschine und Trockner sind vorhanden und gegen Gebühr nutzbar." },
      { q: "Kann ich die Sauna nutzen?", a: "Ja, die hauseigene Sauna steht Ihnen gegen Gebühr zur Verfügung." },
      { q: "Was kostet die Endreinigung?", a: "Die Endreinigung beträgt einmalig 150,00 €." },
      { q: "Gibt es einen Parkplatz?", a: "Ja, ein PKW-Stellplatz befindet sich direkt auf dem Grundstück." },
      { q: "Gibt es Kinderbetten?", a: "Kinderreisebett und Hochstuhl stellen wir Ihnen auf Anfrage kostenlos zur Verfügung." },
    ],
  },
  {
    title: "Umgebung & Aktivitäten",
    faqs: [
      { q: "Wie weit ist es zum Strand?", a: "Der Strand, die Promenade und die Geschäfte sind in ca. 5 Minuten zu Fuß erreichbar – genauso wie Cafés, Bäcker und alles Weitere. Beachvolleyballfelder und der Surfclub befinden sich direkt am Strand und sind in 10–15 Minuten zu Fuß zu erreichen." },
      { q: "Gibt es Einkaufsmöglichkeiten?", a: "Ein Supermarkt ist nur wenige Gehminuten entfernt. Zusätzlich gibt es ein Kaufhaus, in dem Sie viele weitere Dinge finden, die man im Urlaub benötigt. Auch die Bushaltestelle liegt nur 5–6 Minuten zu Fuß von den Häusern." },
      { q: "Was kann man in Schaboiz unternehmen?", a: "Strand, Seebrücke, Beachvolleyball, Minigolf, Tennisplätze und Fahrradtouren entlang der Küste – und vieles mehr. Es gibt ein Wassersportzentrum, in dem man Segeln lernen und surfen kann, sowie eine Disc-Golf-Anlage mit kostenlosen Schnupperkursen in der Hauptsaison. Die nahe gelegene Ostseeinsel ist mit dem Auto schnell erreichbar und eignet sich hervorragend für einen Tagesausflug. Außerdem finden im Ort regelmäßig Events statt, die Sie bei der örtlichen Tourist-Information einsehen können." },
    ],
  },
];

const allFaqs = faqCategories.flatMap((cat) => cat.faqs);

const FAQPage = () => {
  return (
    <>
      <SEO
        title="Häufige Fragen (FAQ) · Ferienhaus Anja mit Hund"
        description="Antworten zu Buchung, Hunden, Kindern, Ausstattung & Umgebung – alles Wichtige für Ihren Aufenthalt im Ferienhaus Anja in Schaboiz an der Ostsee."
        path="/faq"
        jsonLd={[
          faqPageJsonLd(allFaqs),
          breadcrumbJsonLd([
            { name: "Startseite", path: "/" },
            { name: "Häufige Fragen", path: "/faq" },
          ]),
        ]}
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Häufige Fragen
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              Hier finden Sie Antworten auf die wichtigsten Fragen rund um Ihren Aufenthalt 
              in unseren Schwedenhäusern.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow max-w-3xl space-y-12">
            {faqCategories.map((cat) => (
              <div key={cat.title}>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{cat.title}</h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {cat.faqs.map((faq, i) => (
                    <AccordionItem key={i} value={`${cat.title}-${i}`} className="bg-card rounded-xl border border-border px-6 shadow-soft">
                      <AccordionTrigger className="font-display text-base font-medium text-foreground hover:no-underline py-5">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground font-body text-sm leading-relaxed pb-5">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </section>

        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-4">Noch Fragen?</h2>
            <p className="text-muted-foreground font-body text-lg mb-8">Kontaktieren Sie uns – wir helfen Ihnen gerne weiter.</p>
            <Link to="/kontakt">
              <Button variant="hero" size="lg">Kontakt aufnehmen</Button>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default FAQPage;