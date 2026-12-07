import HeroSection from "@/components/sections/home/HeroSection";
import ExpertiseSection from "@/components/sections/home/ExpertiseSection";
import OverviewSection from "@/components/sections/home/OverviewSection";
import ShowcaseSection from "@/components/sections/home/ShowcaseSection";
import ProcessSection from "@/components/sections/home/ProcessSection";
import FinalCTASection from "@/components/sections/home/FinalCTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ExpertiseSection />
      <OverviewSection />
      <ShowcaseSection type="products" />
      <ShowcaseSection type="studio" />
      <ProcessSection />
      <FinalCTASection />
    </>
  );
}
