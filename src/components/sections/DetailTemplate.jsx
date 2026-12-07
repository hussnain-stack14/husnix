import Link from "next/link";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function DetailTemplate({ eyebrow, title, summary, items = [], backHref, backLabel }) {
  return (
    <>
      <section className="page-hero">
        <Container>
          <Link href={backHref} className="eyebrow">{backLabel}</Link>
          <h1>{title}</h1>
          <p className="section-copy">{summary}</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="detail-layout">
            <div>
              <p className="eyebrow">{eyebrow}</p>
              <h2>Built for clarity and lasting value.</h2>
              <p>HUSNIX approaches every engagement with a focus on maintainable implementation, measurable outcomes and a product experience that feels clear at every stage.</p>
              {items.length > 0 && <div className="feature-list">{items.map((item) => <div key={item}><span />{item}</div>)}</div>}
            </div>
            <aside className="aside">
              <p className="eyebrow">Next step</p>
              <h3>Discuss this opportunity</h3>
              <p>Talk with the HUSNIX team about your goals.</p>
              <Button href="/contact">Start a Conversation</Button>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
