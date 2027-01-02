import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Intro({ label, title, children, back, action }) {
  return (
    <header className="container archive page-intro">
      <div>
        {back ? <Link className="eyebrow" href={back}>← {label}</Link> : <p className="eyebrow">{label}</p>}
        <h1>{title}<em aria-hidden="true">.</em></h1>
      </div>
      <div>
        <p className="section-copy">{children}</p>
        {action && <div className="btn-row">{action}</div>}
      </div>
    </header>
  );
}

export function Chapters({ title, label, items, children }) {
  return (
    <section className="container chapters">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        {children}
      </div>
      <div>
        {items.map(([heading, copy], i) => (
          <div className="chapter" key={heading}>
            <span aria-hidden="true">{String(i + 1).padStart(2,"0")}</span>
            <div><h3>{heading}</h3><p>{copy}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReadNext({ href, label, title }) {
  return (
    <Link className="container read-next" href={href}>
      <span className="eyebrow">{label}</span>
      <span>{title}</span><ArrowRight aria-hidden="true" />
    </Link>
  );
}
