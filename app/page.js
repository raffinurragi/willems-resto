import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import VideoSection from "@/components/VideoSection";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import ReservationProvider from "@/components/ReservationProvider";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LanguageProvider from "@/components/LanguageProvider";
import { siteConfig } from "@/config/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    slogan: siteConfig.tagline,
    description: siteConfig.description.id,
    url: siteConfig.url,
    telephone: siteConfig.whatsapp.display,
    email: siteConfig.email,
    servesCuisine: ["Seafood", "Halal"],
    maximumAttendeeCapacity: 300,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.location.address,
      addressCountry: "ID",
    },
    openingHoursSpecification: siteConfig.hoursSchema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [siteConfig.instagram.url],
  };

  return (
    <LanguageProvider>
    <ReservationProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <VideoSection />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </ReservationProvider>
    </LanguageProvider>
  );
}
