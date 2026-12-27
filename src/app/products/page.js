import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { Intro } from "@/components/sections/Editorial";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import ProductPreview from "@/components/sections/products/ProductPreview";
import { products } from "@/data/products";

export const metadata = pageMetadata("/products", {
  title: "Products",
  description: "Try Crease, Smart Safar, Almadina Tarpal House and Prompt Gallery. Explore their interfaces and read practical use cases.",
});

export default function ProductsPage() {
  return (
    <>
      <Intro label="Husnix products" title="Products and prototypes">
        Score a match offline, find a bus in Faisalabad request a custom tarpaulin or explore image prompts. Open a screenshot for a closer look, or try the live app.
      </Intro>
      <div className="container">
        {products.map((product, index) => (
          <article key={product.slug} className="product-spread">
            <ProductPreview product={product} variant="detail" />
            <div>
              <p className="folio-label">0{index + 1} / {product.category}</p>
              <h2>{product.name}</h2>
              <p className="section-copy">{product.summary}</p>
              <p className="project-facts">{product.details}</p>
              <div className="btn-row">
                <a className="btn" href={product.live || product.repo}>{product.live ? "Live demo" : "GitHub"} ↗</a>
                <Link className="btn secondary" href={"/products/" + product.slug} aria-label={"Use cases for " + product.name}>Use cases →</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <FinalCTASection />
    </>
  );
}
