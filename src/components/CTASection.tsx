import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BUSINESS } from "@/lib/seo";

const CTASection = () => {
  return (
    <section className="section-padding" aria-labelledby="cta-heading">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-ocean-gradient rounded-3xl p-8 md:p-12 lg:p-16 text-center"
        >
          <h2 id="cta-heading" className="font-display text-3xl md:text-4xl font-semibold text-cream mb-4">
            Bereit für Ihre Auszeit?
          </h2>
          <p className="text-cream/80 font-body text-lg max-w-lg mx-auto mb-8">
            Schreiben Sie uns gerne Ihre Fragen, Anmerkungen oder Buchungsanfragen 
            per Mail oder rufen Sie uns an.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/verfuegbarkeit">
              <Button size="xl" className="w-full sm:w-auto bg-cream text-foreground hover:bg-cream/90 font-semibold shadow-medium">
                Verfügbarkeit prüfen
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-cream/70 font-body text-sm">
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2 hover:text-cream transition-colors">
              <Phone className="w-4 h-4" />
              {BUSINESS.phoneDisplay}
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 hover:text-cream transition-colors">
              <Mail className="w-4 h-4" />
              {BUSINESS.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;