import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { projects } from "@/data/projects";

export default function ShowcaseSection({ type = "products" }) {
  const isProducts = type === "products";
  const items = isProducts ? products : projects;
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow={isProducts ? "HUSNIX Products" : "HUSNIX Studio"} title={isProducts ? "Company-owned products." : "Built for external clients."} copy={isProducts ? "Our own SaaS applications and digital platforms." : "Custom applications and business systems developed for client organizations."} />
        <div className="grid-3" style={{ marginTop: 42 }}>
          {items.map((item) => (
            <Link href={`/${isProducts ? "products" : "studio-work"}/${item.slug}`} className="card" key={item.slug}>
              <div className="mock-panel" style={{ minHeight: 180, marginBottom: 20 }}>
                <div className="mock-screen"><div className="window-heading"><b /><span /></div><div className="mock-lines"><i /><i /><i /></div></div>
              </div>
              <span className="tag">{isProducts ? item.status : item.projectType}</span>
              <h3>{item.name}</h3><p>{item.summary}</p><ArrowUpRight size={18} color="var(--color-accent)" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
