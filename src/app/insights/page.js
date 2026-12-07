import Link from "next/link";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { insights } from "@/data/insights";

export const metadata = { title: "Insights", description: "Engineering, product and AI insights from HUSNIX." };

export default function InsightsPage() {
  return (
    <>
      <section className="page-hero"><Container><p className="eyebrow">HUSNIX Insights</p><h1>Ideas for building better software.</h1><p className="section-copy">Perspective on engineering, products and modern technology.</p></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Latest" title="Explore our thinking." /><div className="grid-3" style={{ marginTop: 42 }}>{insights.map((article) => <Link className="card" href={`/insights/${article.slug}`} key={article.slug}><span className="tag">{article.category}</span><h3>{article.title}</h3><p>{article.summary}</p><p className="muted">{article.date}</p></Link>)}</div></Container></section>
    </>
  );
}
