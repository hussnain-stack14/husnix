import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function FinalCTASection() {
  return (
    <section className="section cta">
      <Container style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 30 }}>
        <div><p className="eyebrow">Have a project in mind?</p><h2 className="section-title" style={{ marginBottom: 0 }}>Let&apos;s build what&apos;s next.</h2></div>
        <Button href="/contact">Start a Project <ArrowRight size={18} /></Button>
      </Container>
    </section>
  );
}
