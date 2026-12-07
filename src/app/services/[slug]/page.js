import { notFound } from "next/navigation";
import DetailTemplate from "@/components/sections/DetailTemplate";
import Container from "@/components/layout/Container";
import { services } from "@/data/services";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.name, description: service.summary } : {};
}
export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return (
    <>
      <DetailTemplate eyebrow="Service" title={service.name} summary={service.summary} items={service.outcomes} backHref="/services" backLabel="← All Services" />
      <section className="section">
        <Container className="mock-grid">
          <div><p className="eyebrow">The challenge</p><h2 className="section-title" style={{ fontSize: 42 }}>{service.problem}</h2><p className="section-copy">HUSNIX starts with the real operational context, then aligns the implementation around maintainable capabilities and clear outcomes.</p></div>
          <div className="mock-panel"><div className="mock-screen"><div className="window-heading"><b /><span /></div><div className="mock-lines"><i /><i /><i /></div></div></div>
        </Container>
      </section>
      <section className="section">
        <Container><p className="eyebrow">Technology and capabilities</p><h2 className="section-title" style={{ fontSize: 42 }}>The right tools, selected deliberately.</h2><div className="filters">{service.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div></Container>
      </section>
    </>
  );
}
