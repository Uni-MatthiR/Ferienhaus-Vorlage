import hausEingang from "@/assets/haus-eingang.jpg";
import hausGartenTerrasse from "@/assets/haus-garten-terrasse.jpg";
import houseNord from "@/assets/house-nord.jpg";
import houseSued from "@/assets/house-sued.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import garten from "@/assets/garten.jpg";
import frontNice from "@/assets/front-nice.jpg";
import interiorKitchen from "@/assets/interior-kitchen.jpg";
import heroBeach from "@/assets/hero-beach.jpg";

const images = [
  { src: hausEingang, alt: "Eingangsbereich der Ferienhäuser" },
  { src: interiorLiving, alt: "Wohnzimmer im Ferienhaus" },
  { src: heroBeach, alt: "Hund am Ostseestrand" },
  { src: hausGartenTerrasse, alt: "Garten und Terrasse mit Blick auf die Ferienhäuser" },
  { src: houseNord, alt: "Haus Nord Außenansicht" },
  { src: interiorKitchen, alt: "Küche im Ferienhaus" },
  { src: houseSued, alt: "Haus Süd Außenansicht" },
  { src: garten, alt: "Eingezäunter Garten" },
  { src: frontNice, alt: "Ferienhaus mit Veranda" },
];

const ImageBand = () => {
  // Double the images for seamless loop
  const allImages = [...images, ...images];

  return (
    <section className="py-6 md:py-10 overflow-hidden bg-background" aria-label="Bildergalerie">
      <div className="relative">
        <div className="flex gap-3 md:gap-4 animate-scroll">
          {allImages.map((image, index) => (
            <div
              key={index}
              className="shrink-0 w-[280px] md:w-[360px] h-[200px] md:h-[260px] rounded-xl overflow-hidden"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageBand;