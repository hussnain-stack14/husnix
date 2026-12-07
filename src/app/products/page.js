import Link from "next/link";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { products } from "@/data/products";

export const metadata = { title: "Products", description: "HUSNIX-owned SaaS applications and digital products." };

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero"><Container><p className="eyebrow">HUSNIX Products</p><h1>Software we own and operate.</h1><p className="section-copy">Original SaaS applications and digital platforms developed by HUSNIX. Product statuses clearly distinguish active development and planning concepts.</p></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Product Portfolio" title="Ideas becoming useful products." /><div className="grid-3" style={{ marginTop: 42 }}>{products.map((product) => <Link className="card" href={`/products/${product.slug}`} key={product.slug}><span className="tag">{product.status}</span><h3>{product.name}</h3><p>{product.summary}</p><p className="eyebrow">View Product →</p></Link>)}</div></Container></section>
      <FinalCTASection />
    </>
  );
}
