import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HeroSection from "@/components/HeroSection";
import ImageBand from "@/components/ImageBand";
import FeaturesSection from "@/components/FeaturesSection";
import HouseTeaserSection from "@/components/HouseTeaserSection";
import GallerySection from "@/components/GallerySection";
import PricingTeaser from "@/components/PricingTeaser";
import LocationTeaser from "@/components/LocationTeaser";
import FAQTeaser from "@/components/FAQTeaser";
import CTASection from "@/components/CTASection";
import SEO from "@/components/SEO";
import { vacationRentalJsonLd } from "@/lib/seo";
import heroPreload from "@/assets/haus-blumen.jpg";

const Index = () => {
  return (
    <>
      <SEO
        title="Ferienhaus Anja · Hundefreundliche Ferienhäuser an der Ostsee"
        description="Zwei hundefreundliche Ferienhäuser in Schaboiz an der Ostsee – eingezäunter Garten, Sauna, Strandnähe & ideal für Familien. Bis zu 8 Personen."
        path="/"
        imageAlt="Ferienhaus Anja mit blühendem Garten in Schaboiz"
        jsonLd={vacationRentalJsonLd()}
        preloadImage={heroPreload}
      />
      <SiteHeader />
      <main>
        <HeroSection />
        <ImageBand />
        <FeaturesSection />
        <HouseTeaserSection />
        <GallerySection />
        <PricingTeaser />
        <LocationTeaser />
        <FAQTeaser />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  );
};

export default Index;
