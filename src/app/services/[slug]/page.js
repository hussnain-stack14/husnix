import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { pageMetadata } from "@/data/metadata";
import { notFound } from "next/navigation";
import { Intro, Chapters, ReadNext } from "@/components/sections/Editorial";
import { services } from "@/data/services";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

async function getService(params) {
  const { slug } = await params;
  return services.find(item => item.slug === slug) || notFound();
}

export async function generateMetadata({ params }) {
  const service = await getService(params);
  return pageMetadata("/services/" + service.slug, { title: service.name, description: service.summary });
}

export default async function ServiceDetail({ params }) {
  const service = await getService(params);
  const enquiry = "/contact?service=" + service.slug;
  return (
    <>
      <Intro label="All services" back="/services" title={service.name}>{service.summary}</Intro>
      <section className="container folio scope">
        <div>
          <h2>First release<em aria-hidden="true">.</em></h2>
          <p>Bring a sample task to our first conversation. We’ll map who does what, agree on one test for success and choose which deliverables belong in the first release.</p>
          <div className="btn-row"><Link href={enquiry} className="btn">Start a project <ArrowRight size={18}/></Link><Link className="btn secondary" href={service.example[1]}>{service.example[0]} <ArrowRight size={18}/></Link></div>
        </div>
        <div><h3>Example deliverables</h3><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>
      <Chapters title={service.question} label="Example project" items={service.steps}>
        <div className="proof"><h3>Sample acceptance test</h3><p>{service.check}</p></div>
      </Chapters>
      <ReadNext label="Related reading" href={service.path} title={service.related} />
      <div className="container section"><Link className="btn" href={enquiry}>Discuss {service.shortName} <ArrowRight size={18}/></Link></div>
    </>
  );
}
