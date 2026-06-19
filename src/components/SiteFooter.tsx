import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { BUSINESS, SITE_NAME } from "@/lib/seo";

const SiteFooter = () => {
  return (
    <footer className="bg-foreground text-primary-foreground" role="contentinfo">
      <div className="container-wide px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-xl font-semibold mb-1">
              {SITE_NAME}
            </h3>
            <p className="font-display text-sm text-primary-foreground/60 mb-4">Ferienhäuser an der Ostsee</p>
            <p className="text-primary-foreground/70 font-body text-sm leading-relaxed mb-6">
              Hundefreundliche Ferienhäuser in {BUSINESS.city} an der Ostsee.
              Strandnah, mit Sauna und Platz für bis zu 8 Personen.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-lg font-medium mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Startseite", href: "/" },
                { label: "Unsere Häuser", href: "/haeuser" },
                { label: "Ausstattung", href: "/ausstattung" },
                { label: "Preise", href: "/preise" },
                { label: "Verfügbarkeit", href: "/verfuegbarkeit" },
                { label: "Lage & Umgebung", href: "/lage" },
                { label: "FAQ", href: "/faq" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm font-body"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-medium mb-4">Kontakt</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-ocean-light shrink-0" />
                <span className="text-sm text-primary-foreground/70 font-body">
                  {BUSINESS.street}<br />{BUSINESS.postalCode} {BUSINESS.city}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-ocean-light shrink-0" />
                <a href={`tel:${BUSINESS.phone}`} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors font-body">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-ocean-light shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors font-body">
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-lg font-medium mb-4">Rechtliches</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/impressum" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm font-body">
                  Impressum
                </Link>
              </li>
              <li>
                <Link to="/datenschutz" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm font-body">
                  Datenschutzerklärung
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-sm text-primary-foreground/50 font-body">
            © {new Date().getFullYear()} {SITE_NAME} · {BUSINESS.street} · {BUSINESS.postalCode} {BUSINESS.city}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;