import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { breadcrumbJsonLd } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";

const VerfuegbarkeitPage = () => {
  return (
    <>
      <SEO
        title="Verfügbarkeit prüfen · Ferienhaus Anja"
        description="Belegungskalender beider hundefreundlicher Ferienhäuser in Schaboiz. Prüfen Sie Ihren Wunschtermin und senden Sie direkt eine unverbindliche Anfrage."
        path="/verfuegbarkeit"
        jsonLd={breadcrumbJsonLd([
          { name: "Startseite", path: "/" },
          { name: "Verfügbarkeit", path: "/verfuegbarkeit" },
        ])}
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Verfügbarkeit
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              Prüfen Sie die Belegung unserer Ferienhäuser Haus Nord und Haus Süd.
              Belegte Tage sind im Kalender farblich markiert.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow max-w-4xl">
            <AvailabilityCalendar />

            <p className="text-muted-foreground font-body text-sm text-center mt-6">
              Kurzfristige Änderungen vorbehalten. Für verbindliche Auskünfte
              kontaktieren Sie uns bitte direkt.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h2 className="font-display text-3xl font-semibold text-foreground mb-4">
              Ihr Wunschtermin ist frei?
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-8">
              Senden Sie uns direkt Ihre Buchungsanfrage – wir melden uns
              schnellstmöglich.
            </p>
            <Link to="/kontakt">
              <Button variant="hero" size="xl">
                Buchungsanfrage senden
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default VerfuegbarkeitPage;
