import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { breadcrumbJsonLd, BUSINESS, addressLine } from "@/lib/seo";
import { Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const KontaktPage = () => {
  return (
    <>
      <SEO
        title="Kontakt & Buchungsanfrage · Ferienhaus Anja"
        description={`Stellen Sie Ihre unverbindliche Buchungsanfrage für Haus Nord oder Haus Süd. Telefon ${BUSINESS.phoneDisplay} oder per E-Mail – wir melden uns schnellstmöglich.`}
        path="/kontakt"
        jsonLd={breadcrumbJsonLd([
          { name: "Startseite", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ])}
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Kontakt & Buchungsanfrage
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              Wir freuen uns auf Ihre Nachricht!
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 md:p-12 shadow-card text-center"
            >
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-6">
                So erreichen Sie uns
              </h2>
              <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
                Bitte schreiben Sie uns eine E-Mail mit Ihrer Buchungsanfrage für einen bestimmten Zeitraum 
                sowie der Anzahl der Personen und – falls zutreffend – der Anzahl der Hunde. 
                Oder rufen Sie uns einfach an.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-3 px-6 py-4 rounded-xl bg-ocean/10 hover:bg-ocean/20 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-body text-xs text-muted-foreground">E-Mail</p>
                    <p className="font-body font-medium text-foreground group-hover:text-primary transition-colors">
                      {BUSINESS.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="flex items-center gap-3 px-6 py-4 rounded-xl bg-ocean/10 hover:bg-ocean/20 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-body text-xs text-muted-foreground">Telefon</p>
                    <p className="font-body font-medium text-foreground group-hover:text-primary transition-colors">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <p className="font-body text-sm">{addressLine}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-8 p-6 bg-sage-light rounded-2xl text-center max-w-lg mx-auto"
            >
              <p className="font-display font-semibold text-foreground mb-2">Ihre Gastgeber</p>
              <p className="font-body text-sm text-muted-foreground">
                Wir kümmern uns persönlich um alles rund um Ihren Aufenthalt und
                freuen uns darauf, Sie bei uns begrüßen zu dürfen. Bei Fragen rufen Sie uns gerne an!
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default KontaktPage;
