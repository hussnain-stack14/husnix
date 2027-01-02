import FinalCTASection from "./home/FinalCTASection";
import { services } from "@/data/services";
import Link from "next/link";
import ProductPreview from "@/components/sections/products/ProductPreview";
import { Chapters } from "@/components/sections/Editorial";

export default function CaseStudy({ product, studio = false, children }) {
  return (
    <>
      <section className="container product-intro">
        <Link href={studio ? "/studio-work" : "/products"} className="eyebrow product-back-link">← {studio ? "Studio work" : "All products"}</Link>
        <div className="product-detail-grid">
          <div className="product-detail-copy">
            <p className="eyebrow">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="section-copy">{product.summary}</p>
            <p className="project-facts">{product.status} · {product.role}</p>
            <ul className="filters" aria-label="Technology stack">{product.stack.map(tool => <li className="tag" key={tool}>{tool}</li>)}</ul>
            <div className="btn-row">
              <a className="btn" href={product.live || product.repo}>
                {product.live ? "Live demo" : "View on GitHub"} ↗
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
      <Chapters label={product.status} title={product.problem} items={[["My role and the result", product.result], ["Implementation", product.approach]]} />
      <div id="use-cases">
        <Chapters label="Use cases" title={product.question} items={product.cases}>

          <ul className="filters">{product.features.map(feature => <li className="tag" key={feature}>{feature}</li>)}</ul>
          <Link className="text-link" href={"/services/" + product.service}>{product.related} →</Link>
        </Chapters>
      </div>
      {children}
      <FinalCTASection service={services.find(item => item.slug === product.service)}/>
    </>
  );
}
