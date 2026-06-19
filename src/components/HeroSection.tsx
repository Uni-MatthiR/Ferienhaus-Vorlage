import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import hausAbendhimmel from "@/assets/haus-abendhimmel.jpg";
import hausBlumen from "@/assets/haus-blumen.jpg";
import fruehstueckTerrasse from "@/assets/fruehstueck-terrasse.jpg";
import esszimmer from "@/assets/esszimmer.jpg";

const heroImages = [
  { src: hausBlumen, alt: "Ferienhaus mit blühendem Garten" },
  { src: hausAbendhimmel, alt: "Ferienhaus im Abendlicht" },
  { src: fruehstueckTerrasse, alt: "Frühstück auf der Terrasse" },
  { src: esszimmer, alt: "Gemütliches Esszimmer im Ferienhaus" },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[100svh] flex items-end md:items-center" aria-label="Willkommen">
      {/* Background Image Slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={current}
            src={heroImages[current].src}
            alt={heroImages[current].alt}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            loading="eager"
          />
        </AnimatePresence>
        {/* Lokale Abdunklung nur im Textbereich (unten links), Foto bleibt rundherum sichtbar */}
        <div className="absolute inset-0 bg-[radial-gradient(75%_75%_at_22%_60%,rgba(10,18,26,0.62)_0%,rgba(10,18,26,0.22)_42%,transparent_72%)]" />
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-cream w-6" : "bg-cream/40"}`}
            aria-label={`Bild ${i + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container-wide px-5 md:px-8 pb-20 md:pb-0 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-cream/80 font-body text-sm md:text-base tracking-widest uppercase mb-4 [text-shadow:0_2px_10px_rgba(0,0,0,0.5)]">
            Ferienhaus Anja · Schaboiz an der Ostsee
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-cream leading-tight mb-6 [text-shadow:0_2px_14px_rgba(0,0,0,0.5)]">
            Ihre Auszeit <br className="hidden md:block" />
            an der Ostsee
          </h1>
          <p className="text-cream/85 font-display text-lg md:text-xl leading-relaxed mb-8 max-w-lg [text-shadow:0_2px_10px_rgba(0,0,0,0.5)]">
            Herzlich willkommen im Ferienhaus Anja – zwei gemütliche
            Ferienhäuser mit Sauna, Garten und Strandnähe.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link to="/verfuegbarkeit">
              <Button variant="hero" size="xl" className="w-full sm:w-auto bg-cream text-foreground hover:bg-cream/90 font-display">
                Verfügbarkeit prüfen
              </Button>
            </Link>
            <Link to="/haeuser">
              <Button variant="hero-outline" size="xl" className="w-full sm:w-auto border-foreground/30 text-foreground font-display hover:bg-cream hover:text-foreground">
                Häuser entdecken
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-cream/40 rounded-full flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-cream/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
