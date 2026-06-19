import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ShoppingBag, TreePine, Disc3 } from "lucide-react";
import { motion } from "framer-motion";
import { addressLine, BUSINESS } from "@/lib/seo";

const highlights = [
  { icon: MapPin, text: "Strand in 5 Minuten zu Fuß" },
  { icon: ShoppingBag, text: "Supermarkt & Geschäfte zu Fuß" },
  { icon: TreePine, text: "Wald direkt nebenan" },
  { icon: Disc3, text: "Sport- & Freizeitangebote im Ort" },
  { icon: Clock, text: addressLine },
];

const LocationTeaser = () => {
  return (
    <section className="section-padding bg-foreground text-primary-foreground" aria-labelledby="location-heading">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-ocean-light font-body text-sm tracking-widest uppercase mb-3">Lage & Umgebung</p>
            <h2 id="location-heading" className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Schaboiz – <br />Ihr Tor zur Ostsee
            </h2>
            <p className="text-primary-foreground/75 font-body text-lg leading-relaxed mb-8">
              Eingebettet zwischen Ostseestrand und Naturwald liegt Schaboiz –
              ein ruhiger Badeort an der Ostseeküste. Wald, Strand, Geschäfte
              und Promenade sind von unseren Häusern zu Fuß erreichbar.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <item.icon className="w-5 h-5 text-ocean-light shrink-0 mt-0.5" />
                  <span className="text-sm text-primary-foreground/80 font-body">{item.text}</span>
                </div>
              ))}
            </div>
            <Link to="/lage">
              <Button variant="hero-outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-foreground">
                Mehr zur Lage
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden aspect-square bg-foreground/50"
          >
            {/* TODO: Karte anpassen – Adresse als Suchbegriff in der q=…-URL eintragen. */}
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(addressLine)}&z=12&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Karte – ${BUSINESS.city}`}
              className="rounded-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationTeaser;