import { pageMetadata } from "@/data/metadata";
import { notFound } from "next/navigation";
import { Intro, Chapters, ReadNext } from "@/components/sections/Editorial";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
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
  return (
    <>
      <Intro label="All services" back="/services" title={service.name}>{service.summary}</Intro>
      <Chapters title={service.question} label="Example project" items={service.steps}>
        <div className="proof"><h3>Sample acceptance test</h3><p>{service.check}</p></div>
      </Chapters>
      <ReadNext label="Related reading" href={service.path} title={service.related} />
      <FinalCTASection />
    </>
  );
}
