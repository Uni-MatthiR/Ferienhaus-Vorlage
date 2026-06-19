import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Ruler, Dog } from "lucide-react";
import { motion } from "framer-motion";
import hausNordFront from "@/assets/haus-nord-front.png";
import hausSuedFront from "@/assets/haus-sued-front.jpg";

const houses = [
  {
    name: "Haus Nord",
    image: hausNordFront,
    alt: "Ferienhaus Haus Nord – Außenansicht",
    description: "Helles Ferienhaus mit nordischem Charme. 100 m², 3 Schlafzimmer, eigener Garten.",
    details: [
      { icon: Users, text: "Bis zu 8 Pers." },
      { icon: Ruler, text: "ca. 100 m²" },
      { icon: Dog, text: "Hundefreundlich" },
    ],
  },
  {
    name: "Haus Süd",
    image: hausSuedFront,
    alt: "Ferienhaus Haus Süd – Außenansicht mit Garten",
    description: "Gemütliches Ferienhaus mit praktischer Ausstattung. 100 m², 3 Schlafzimmer, eingezäunter Garten.",
    details: [
      { icon: Users, text: "Bis zu 8 Pers." },
      { icon: Ruler, text: "ca. 100 m²" },
      { icon: Dog, text: "Hundefreundlich" },
    ],
  },
];

const HouseTeaserSection = () => {
  return (
    <section className="section-padding" aria-labelledby="houses-heading">
      <div className="container-narrow">
        <div className="text-center mb-6">
          <h2 id="houses-heading" className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-2">
            Unsere Ferienhäuser
          </h2>
          <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
            Zwei Doppelhaushälften im skandinavischen Stil –
            beide mit eigenem Garten, Terrasse und Sauna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {houses.map((house, index) => (
            <motion.article
              key={house.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-medium transition-all group"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={house.image}
                  alt={house.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-background/90 backdrop-blur-sm text-foreground font-display font-semibold px-3 py-1 rounded-full text-xs">
                    {house.name}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {house.name}
                </h3>
                <p className="text-muted-foreground font-body text-xs leading-relaxed mb-3">
                  {house.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-3">
                  {house.details.map((detail) => (
                    <div key={detail.text} className="flex items-center gap-1.5 text-xs text-muted-foreground font-body">
                      <detail.icon className="w-3.5 h-3.5 text-primary" />
                      {detail.text}
                    </div>
                  ))}
                </div>
                <Link to="/haeuser">
                  <Button variant="outline" size="sm" className="group/btn text-xs">
                    Mehr erfahren
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HouseTeaserSection;
