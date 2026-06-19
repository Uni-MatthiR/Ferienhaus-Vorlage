// Zentrale Bildquelle für die Galerien.
// "single source of truth": Häuser- und Ausstattungs-Seite nutzen `housePhotos`,
// die Impressionen-Galerie auf der Startseite nutzt `housePhotos` + `beachPhotos`.
// Neue Fotos einfach hier eintragen – dann erscheinen sie überall automatisch.

import interiorLiving from "@/assets/interior-living.jpg";
import interiorKitchen from "@/assets/interior-kitchen.jpg";
import interiorBedroom from "@/assets/interior-bedroom.jpg";
import garten from "@/assets/garten.jpg";
import hausGartenTerrasse from "@/assets/haus-garten-terrasse.jpg";
import fruehstueckVeranda from "@/assets/fruehstueck-veranda.jpg";
import fruehstueckTerrasse from "@/assets/fruehstueck-terrasse.jpg";
import treppe from "@/assets/treppe.jpg";
import badSauna from "@/assets/bad-sauna.jpg";
import sauna from "@/assets/sauna.jpg";
import esszimmer from "@/assets/esszimmer.jpg";
import flurEingang from "@/assets/flur-eingang.jpg";
import hausEingang from "@/assets/haus-eingang.jpg";
import frontNice from "@/assets/front-nice.jpg";
import hausAbendhimmel from "@/assets/haus-abendhimmel.jpg";
import hausBlumen from "@/assets/haus-blumen.jpg";
import houseNord from "@/assets/house-nord.jpg";
import houseSued from "@/assets/house-sued.jpg";

import strandKoerbe from "@/assets/strand-koerbe.jpg";
import seebrueckeNacht from "@/assets/seebruecke-nacht.jpg";
import kuesteWeg from "@/assets/kueste-weg.jpg";
import haengemattenSeebruecke from "@/assets/haengematten-seebruecke.jpg";
import sonnenuntergang from "@/assets/sonnenuntergang.jpg";
import hundestrand from "@/assets/hundestrand.jpg";
import strandVolleyball from "@/assets/strand-volleyball.jpg";
import seebrueckeAbend from "@/assets/seebruecke-abend.jpg";
import strandGegenlicht from "@/assets/strand-gegenlicht.jpg";
import dogBeach from "@/assets/dog-beach.jpg";

export type GalleryImage = { src: string; alt: string };

// Fotos der Häuser selbst (außen/innen) und des Gartens.
export const housePhotos: GalleryImage[] = [
  { src: hausBlumen, alt: "Ferienhaus mit blühendem Garten" },
  { src: interiorLiving, alt: "Gemütliches Wohnzimmer" },
  { src: garten, alt: "Eingezäunter Garten mit Terrasse" },
  { src: interiorKitchen, alt: "Hochwertige Küche" },
  { src: hausGartenTerrasse, alt: "Garten und Terrasse" },
  { src: interiorBedroom, alt: "Schlafzimmer" },
  { src: houseNord, alt: "Haus Nord" },
  { src: fruehstueckVeranda, alt: "Frühstück auf der Veranda" },
  { src: flurEingang, alt: "Eingangsbereich mit Flur" },
  { src: houseSued, alt: "Haus Süd" },
  { src: treppe, alt: "Holztreppe zum Obergeschoss" },
  { src: esszimmer, alt: "Esszimmer" },
  { src: badSauna, alt: "Badezimmer mit Sauna" },
  { src: fruehstueckTerrasse, alt: "Frühstück auf der Terrasse" },
  { src: sauna, alt: "Sauna" },
  { src: hausEingang, alt: "Eingangsbereich der Ferienhäuser" },
  { src: frontNice, alt: "Ferienhaus Frontansicht" },
  { src: hausAbendhimmel, alt: "Haus im Abendhimmel" },
];

// Strand-, Meer- und Seebrücken-Fotos (Umgebung).
export const beachPhotos: GalleryImage[] = [
  { src: strandKoerbe, alt: "Strandkörbe mit Seebrücke" },
  { src: seebrueckeNacht, alt: "Seebrücke bei Nacht" },
  { src: kuesteWeg, alt: "Küstenweg am Strand" },
  { src: haengemattenSeebruecke, alt: "Hängematten an der Seebrücke" },
  { src: sonnenuntergang, alt: "Sonnenuntergang über der Ostsee" },
  { src: hundestrand, alt: "Hundestrand" },
  { src: strandVolleyball, alt: "Strand mit Beachvolleyball" },
  { src: seebrueckeAbend, alt: "Seebrücke am Abend" },
  { src: strandGegenlicht, alt: "Strand im Gegenlicht" },
  { src: dogBeach, alt: "Hund am Strand" },
];
