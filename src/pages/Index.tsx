import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import USPSection from "@/components/USPSection";
import WebGLSection from "@/components/WebGLSection";
import LocationSection from "@/components/LocationSection";
import GallerySection from "@/components/GallerySection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

/* ========== EDITABLE: SEO Configuration ========== */
const seoConfig = {
  title: "Skyline Heights | Premium Luxury Apartments in Gurgaon",
  description: "Discover Skyline Heights - Luxury 2, 3 & 4 BHK apartments in Sector 45, Gurgaon. World-class amenities, strategic location, RERA approved. Book your dream home today!",
  keywords: "luxury apartments gurgaon, 3 bhk flat gurgaon, premium housing, skyline heights, sector 45 gurgaon",
};

const Index = () => {
  return (
    <>
      <Helmet>
        <title>{seoConfig.title}</title>
        <meta name="description" content={seoConfig.description} />
        <meta name="keywords" content={seoConfig.keywords} />
        <meta property="og:title" content={seoConfig.title} />
        <meta property="og:description" content={seoConfig.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <USPSection />
          <WebGLSection />
          <LocationSection />
          <GallerySection />
          <PricingSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
