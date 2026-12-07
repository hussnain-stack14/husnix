import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  ["01", "Discover", "Clarify the problem, users and intended business outcome."],
  ["02", "Design", "Define architecture, journeys and a practical implementation plan."],
  ["03", "Engineer", "Build, test and review in focused delivery cycles."],
  ["04", "Test and Launch", "Validate quality, deploy safely and prepare the product for real users."],
  ["05", "Maintain and Improve", "Observe performance, support operations and evolve with changing needs."],
];

export default function ProcessSection() {
  return (
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Approach" title="Clear engineering. Continuous progress." copy="A disciplined process keeps decisions visible and delivery predictable." />
        <div className="process-grid">
          {steps.map(([number, title, copy]) => <article className="card" key={number}><p className="eyebrow">{number}</p><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </Container>
    </section>
  );
}
