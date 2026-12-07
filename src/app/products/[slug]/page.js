import { notFound } from "next/navigation";
import DetailTemplate from "@/components/sections/DetailTemplate";
import Container from "@/components/layout/Container";
import { products } from "@/data/products";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? { title: product.name, description: product.summary } : {};
}
export default async function ProductDetail({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return (
    <>
      <DetailTemplate eyebrow="HUSNIX-Owned Product" title={product.name} summary={product.summary} items={[`Category: ${product.category}`, `Status: ${product.status}`, `Audience: ${product.audience}`]} backHref="/products" backLabel="← All Products" />
      <section className="section"><Container className="mock-grid"><div><p className="eyebrow">Product Problem</p><h2 className="section-title" style={{ fontSize: 42 }}>{product.problem}</h2><p className="section-copy">Designed to become a focused, understandable and dependable product for its intended audience.</p></div><div className="mock-panel"><div className="mock-screen"><div className="window-heading"><b /><span /></div><div className="mock-lines"><i /><i /><i /></div></div></div></Container></section>
      <section className="section"><Container><p className="eyebrow">Main Features</p><div className="grid-3" style={{ marginTop: 24 }}>{product.features.map((feature) => <article className="card" key={feature}><h3>{feature}</h3><p>A planned capability for the HUSNIX-owned product concept.</p></article>)}</div></Container></section>
    </>
  );
}
