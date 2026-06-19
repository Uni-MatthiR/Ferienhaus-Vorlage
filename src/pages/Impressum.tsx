import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import { BUSINESS } from "@/lib/seo";

const ImpressumPage = () => {
  return (
    <>
      <SEO
        title="Impressum · Ferienhaus Anja"
        description="Anbieterangaben gemäß § 5 TMG für das Ferienhaus Anja in Schaboiz an der Ostsee."
        path="/impressum"
        noindex
      />
      <SiteHeader />
      <main className="pt-20">
        <section className="section-padding bg-sand-gradient">
          <div className="container-narrow text-center">
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Impressum
            </h1>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow max-w-3xl mx-auto font-body text-foreground/90 text-sm leading-relaxed space-y-6">
            {/* TODO: Anbieterangaben gemäß § 5 TMG durch echte Daten ersetzen. */}
            <div>
              <p className="font-semibold text-foreground">Angaben gemäß § 5 TMG</p>
              <p className="mt-2">
                {BUSINESS.legalName}<br />
                {BUSINESS.street}<br />
                {BUSINESS.postalCode} {BUSINESS.city}
              </p>
            </div>
            <div>
              <p>
                Telefon: <a href={`tel:${BUSINESS.phone}`} className="text-primary hover:underline">{BUSINESS.phoneDisplay}</a><br />
                E-Mail: <a href={`mailto:${BUSINESS.email}`} className="text-primary hover:underline">{BUSINESS.email}</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default ImpressumPage;
