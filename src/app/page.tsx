import { HeroSection } from "@/components/home/HeroSection";
import { AboutOverviewSection } from "@/components/home/AboutOverviewSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { CareersHomeSection } from "@/components/home/CareersHomeSection";
import { ContactHomeSection } from "@/components/home/ContactHomeSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutOverviewSection />
      <ServicesSection />
      <WhyChooseSection />
      <FeaturedProjectsSection />
      <CareersHomeSection />
      <ContactHomeSection />
    </>
  );
}
