import Link from "next/link";
import { ArrowUpRight, Blocks, PanelsTopLeft, CloudCog, Sparkles, Cloud, Waypoints } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export default function OverviewSection() {
  const icons = { Blocks, PanelsTopLeft, CloudCog, Sparkles, Cloud, Waypoints };
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Services" title="A complete technology partner." copy="Focused engineering across digital products, custom systems and cloud infrastructure." />
        <div className="grid-3" style={{ marginTop: 42 }}>
          {services.map((service) => {
            const Icon = icons[service.icon] || Blocks;
            return (
            <Link href={`/services/${service.slug}`} className="card" key={service.slug}>
              <Icon size={26} color="var(--color-accent)" />
              <h3>{service.shortName}</h3><p>{service.summary}</p>
              <p className="eyebrow" style={{ fontSize: 11 }}>{service.capability}</p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--color-secondary)", marginTop: 8 }}>Explore Service <ArrowUpRight size={15} /></span>
            </Link>
          ); })}
        </div>
      </Container>
    </section>
  );
}
