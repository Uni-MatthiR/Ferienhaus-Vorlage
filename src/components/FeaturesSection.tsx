import { Baby, Dog, Waves, Flame, TreePine, Users, Car, Wifi, Armchair } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Baby,
    title: "Kinderfreundlich",
    description: "Spielplätze in der Nähe, verkehrsberuhigter Bereich und ein großer Garten zum Toben.",
  },
  {
    icon: Dog,
    title: "Hundefreundlich",
    description: "Ihre Vierbeiner sind herzlich willkommen – mit eingezäuntem Garten für sicheren Auslauf.",
  },
  {
    icon: Waves,
    title: "Strandnah",
    description: "Nur 5 Minuten zu Fuß zum feinen Ostseestrand von Schaboiz. Promenade und Seebrücke fußläufig.",
  },
  {
    icon: Flame,
    title: "Sauna",
    description: "Entspannen Sie nach einem Tag am Meer in der hauseigenen Sauna (gegen Gebühr).",
  },
  {
    icon: Wifi,
    title: "Glasfaseranschluss",
    description: "Schnelles Internet mit bis zu 250 Mbit/s ↓ und 50 Mbit/s ↑ sowie LAN-Zugänge in beiden Wohnzimmern.",
  },
  {
    icon: Armchair,
    title: "Große Terrassen",
    description: "Gemütliche Terrassen mit Stühlen und Liegen – perfekt zum Entspannen, Lesen oder Sonnenbaden.",
  },
  {
    icon: Users,
    title: "Bis zu 8 Personen",
    description: "Gut 100 m² Wohnfläche – ideal für Familien, Freundesgruppen oder Paare, die es großzügig mögen.",
  },
  {
    icon: Car,
    title: "PKW-Stellplatz",
    description: "Kostenloser Parkplatz direkt auf dem Grundstück. Wald, Strand und Geschäfte zu Fuß erreichbar.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="section-padding bg-sand-gradient" aria-labelledby="features-heading">
      <div className="container-narrow">
        <div className="text-center mb-12 md:mb-16">
          <h2 id="features-heading" className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Das erwartet Sie
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto">
            Alles, was einen entspannten Urlaub an der Ostsee ausmacht – direkt vor Ihrer Haustür.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-6 md:p-8 shadow-card hover:shadow-medium transition-shadow group"
            >
              <div className="w-12 h-12 rounded-xl bg-ocean/10 flex items-center justify-center mb-4 group-hover:bg-ocean/15 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;