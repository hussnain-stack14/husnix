import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import StudioGrid from "@/components/sections/studio/StudioGrid";

export const metadata = { title: "Studio Work", description: "Custom software and client-owned applications built by HUSNIX Studio." };

export default function StudioWorkPage() {
  return (
    <>
      <section className="page-hero"><Container><p className="eyebrow">HUSNIX Studio</p><h1>Custom software for external organizations.</h1><p className="section-copy">Client-owned projects, delivered with careful engineering and clear communication. Visual concepts are clearly labeled and do not represent invented client engagements.</p></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Selected Work" title="Solutions shaped for real operations." /><StudioGrid /></Container></section>
      <FinalCTASection />
    </>
  );
}
