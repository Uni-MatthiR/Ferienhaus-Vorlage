import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

const PricingTeaser = () => {
  return (
    <section className="section-padding" aria-labelledby="pricing-heading">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
             <h2 id="pricing-heading" className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
               Preise unserer Ferienhäuser
             </h2>
             <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
               Saisonale Preise pro Nacht je Haus – für 1–2 oder 3–4 Personen.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Ab 100 € pro Nacht (1–2 Personen)",
                "Jede weitere Person: 15 € / Nacht",
                "Hund: 9 € / Nacht",
                "Endreinigung: einmalig 150 €",
                "Mindestaufenthalt: 5–7 Nächte je nach Saison",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-sm text-foreground">
                  <Check className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/preise">
              <Button variant="default" size="lg">
                Alle Preise ansehen
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl p-8 md:p-10 shadow-card"
          >
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Saisonpreise 2025/2026</h3>
            <div className="space-y-4">
              {[
                { season: "Spätwinter", period: "Jan – Apr", price: "ab 100 €", bg: "bg-sage-light" },
                { season: "Frühsommer", period: "Apr – Jun", price: "ab 120 €", bg: "bg-sand" },
                { season: "Hauptsaison", period: "Jul – Sep", price: "ab 180 €", bg: "bg-ocean/10" },
              ].map((item) => (
                <div key={item.season} className={`${item.bg} rounded-xl p-5 flex items-center justify-between`}>
                  <div>
                    <p className="font-display font-semibold text-foreground">{item.season}</p>
                    <p className="text-muted-foreground font-body text-sm">{item.period}</p>
                  </div>
                  <p className="font-display text-xl font-semibold text-primary">{item.price}</p>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground font-body text-xs mt-4 text-center">
              Preise pro Nacht für 1–2 Personen · zzgl. Endreinigung 150 €
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingTeaser;