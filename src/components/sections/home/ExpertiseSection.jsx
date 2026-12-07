import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { Code2, Cloud, Cpu, Database } from "lucide-react";

const expertise = [
  { icon: Code2, title: "Custom Engineering", copy: "Software shaped around real business and product needs." },
  { icon: Cloud, title: "Cloud Systems", copy: "Reliable architectures built for growth and continuous delivery." },
  { icon: Cpu, title: "AI & Automation", copy: "Practical intelligent workflows that remove operational friction." },
];

export default function ExpertiseSection() {
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Expertise" title="Technology built around meaningful outcomes." copy="From product strategy to production software, HUSNIX engineers systems that are secure, scalable and straightforward to evolve." />
        <div className="grid-3" style={{ marginTop: 42 }}>
          {expertise.map(({ icon: Icon, title, copy }) => (
            <article className="card" key={title}><Icon size={28} color="var(--color-accent)" /><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </Container>
    </section>
  );
}
