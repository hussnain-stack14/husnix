import { notFound } from "next/navigation";
import DetailTemplate from "@/components/sections/DetailTemplate";
import Container from "@/components/layout/Container";
import { projects } from "@/data/projects";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}
export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <DetailTemplate eyebrow={`${project.projectType} · Client-Owned Project`} title={project.name} summary={project.summary} items={project.technologies} backHref="/studio-work" backLabel="← All Studio Work" />
      <section className="section"><Container className="mock-grid"><div><p className="eyebrow">The Challenge</p><h2 className="section-title" style={{ fontSize: 42 }}>{project.challenge}</h2></div><div><p className="eyebrow">HUSNIX Solution</p><p className="section-copy">{project.solution}</p></div></Container></section>
      <section className="section"><Container><p className="eyebrow">Key Features</p><div className="grid-3" style={{ marginTop: 24 }}>{project.features.map((feature) => <article className="card" key={feature}><h3>{feature}</h3><p>Illustrative interface and workflow capability.</p></article>)}</div></Container></section>
    </>
  );
}
