import { pageMetadata } from "@/data/metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductPreview from "@/components/sections/products/ProductPreview";
import { Chapters, ReadNext } from "@/components/sections/Editorial";
import { products } from "@/data/products";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

async function getProduct(params) {
  const { slug } = await params;
  return products.find(item => item.slug === slug) || notFound();
}

export async function generateMetadata({ params }) {
  const product = await getProduct(params);
  return pageMetadata("/products/" + product.slug, { title: product.name, description: product.summary });
}

export default async function ProductDetail({ params }) {
  const product = await getProduct(params);
  const next = products[(products.indexOf(product) + 1) % products.length];
  return (
    <>
      <section className="container product-intro">
        <Link href="/products" className="eyebrow product-back-link">← All products</Link>
        <div className="product-detail-grid">
          <div className="product-detail-copy">
            <p className="eyebrow">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="section-copy">{product.summary}</p>
              <p className="project-facts">{product.details}</p>
            <div className="btn-row">
              <a className="btn" href={product.live || product.repo}>
                {product.live ? "Visit " + product.name : "View on GitHub"} ↗
              </a>
              <a className="btn secondary" href="#use-cases">See use cases ↓</a>
              {product.live && product.repo && (
                <a className="btn secondary" href={product.repo}>View on GitHub ↗</a>
              )}
            </div>
          </div>
          <ProductPreview product={product} variant="detail" />
        </div>
      </section>
      <div id="use-cases">
        <Chapters label="Use cases" title={product.question} items={product.cases}>
          <p>{product.approach}</p>
          <ul className="filters">{product.features.map(feature => <li className="tag" key={feature}>{feature}</li>)}</ul>
          <Link className="text-link" href={"/services/" + product.service}>{product.related} →</Link>
        </Chapters>
      </div>
      <ReadNext label="Next product" href={"/products/" + next.slug} title={next.name} />
    </>
  );
}
