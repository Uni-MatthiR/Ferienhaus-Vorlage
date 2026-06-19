import { motion } from "framer-motion";
import { housePhotos, beachPhotos } from "@/data/galleryImages";

// Haus- und Strandfotos abwechselnd mischen für eine lebendige Impressionen-Galerie.
const images = (() => {
  const mixed: { src: string; alt: string }[] = [];
  const max = Math.max(housePhotos.length, beachPhotos.length);
  for (let i = 0; i < max; i++) {
    if (housePhotos[i]) mixed.push(housePhotos[i]);
    if (beachPhotos[i]) mixed.push(beachPhotos[i]);
  }
  return mixed;
})();

const GallerySection = () => {
  return (
    <section className="section-padding bg-sand-gradient" aria-labelledby="gallery-heading">
      <div className="container-narrow">
        <div className="text-center mb-6">
          <h2 id="gallery-heading" className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-2">
            Impressionen
          </h2>
          <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
            Einblicke in Ihre nächste Auszeit an der Ostsee.
          </p>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
              className="break-inside-avoid rounded-xl overflow-hidden"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full object-contain hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
