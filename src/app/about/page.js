import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCTASection from "@/components/sections/home/FinalCTASection";

export const metadata = { title: "About", description: "About HUSNIX, our philosophy and engineering approach." };

export default function AboutPage() {
  return (
    <>
      <section className="page-hero"><Container><p className="eyebrow">About HUSNIX</p><h1>We engineer with purpose.</h1><p className="section-copy">HUSNIX builds both company-owned products and carefully tailored client solutions.</p></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Our Story" title="A company built around useful software." copy="HUSNIX exists to turn complex ideas into practical digital products. Our work spans company-owned SaaS platforms and carefully tailored software for external organizations." /><div className="grid-3" style={{ marginTop: 42 }}><article className="card"><h3>Mission</h3><p>Turn meaningful ideas into reliable software that creates lasting value.</p></article><article className="card"><h3>Vision</h3><p>Become a trusted engineering partner for products and organizations shaping the future.</p></article><article className="card"><h3>Development Philosophy</h3><p>Design for clarity, build for maintainability, test for confidence and improve through evidence.</p></article></div></Container></section>
      <FinalCTASection />
    </>
  );
}
