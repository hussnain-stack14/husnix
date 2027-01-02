import { pageMetadata } from "@/data/metadata";
import Portfolio from "@/components/sections/Portfolio";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { Intro } from "@/components/sections/Editorial";

export const metadata = pageMetadata("/studio-work", {
  title: "Studio Work",
  description: "Products, business software and independent projects by Hussnain Ali.",
});

export default function StudioWorkPage() {
  return (
    <>
      <Intro label="Portfolio" title="Studio work">
        Independent products, university projects and design studies. Filter by project type, compare screenshots or open a case study to see how a feature works.
      </Intro>
      <Portfolio />
      <FinalCTASection />
    </>
  );
}
