import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="hero">
      <Container className="hero-inner" style={{ display: "grid", gridTemplateColumns: "1.08fr .92fr", alignItems: "center", gap: 48 }}>
        <div>
          <p className="eyebrow">HUSNIX / Software & Technology</p>
          <h1>Engineering the Future.</h1>
          <p>We build SaaS products and custom software for businesses and founders ready to turn ambitious ideas into dependable digital systems.</p>
          <div className="btn-row">
            <Button href="/contact">Start a Project <ArrowRight size={18} /></Button>
            <Button href="/studio-work" variant="secondary">Explore Our Work</Button>
          </div>
        </div>
        <div className="hero-visual" aria-label="Illustrative HUSNIX software interface">
          <div className="hero-window">
            <div className="window-bar"><span /><span /><span /></div>
            <div className="window-body">
              <div className="window-sidebar"><i /><i /><i /><i /></div>
              <div className="window-content">
                <div className="window-heading"><b /><span /></div>
                <div className="window-metrics"><div /><div /><div /></div>
                <div className="window-chart"><i /><i /><i /><i /><i /><i /></div>
                <div className="window-list"><span><CheckCircle2 size={14} /> Systems healthy</span><span>Live</span></div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
