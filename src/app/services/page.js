import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { services } from "@/data/services";

export const metadata = { title: "Services", description: "Custom software, web applications, SaaS, AI, cloud and API engineering services." };

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero"><Container><p className="eyebrow">HUSNIX Services</p><h1>Technology expertise for ambitious ideas.</h1><p className="section-copy">We combine product thinking, careful engineering and dependable delivery across custom software, SaaS, AI and cloud platforms.</p></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Capabilities" title="Built around your needs." /><div className="grid-3" style={{ marginTop: 42 }}>{services.map((service) => <Link className="card" href={`/services/${service.slug}`} key={service.slug}><ArrowUpRight size={22} color="var(--color-accent)" /><h3>{service.name}</h3><p>{service.summary}</p></Link>)}</div></Container></section>
      <FinalCTASection />
    </>
  );
}
