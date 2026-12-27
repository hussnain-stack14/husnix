import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { Intro } from "@/components/sections/Editorial";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import ProductPreview from "@/components/sections/products/ProductPreview";
import { products } from "@/data/products";

export const metadata = pageMetadata("/products", {
  title: "Products",
  description: "Try Crease, Smart Safar and Promptix Gallery. Explore their interfaces and read practical use cases.",
});

export default function ProductsPage() {
  return (
    <>
      <Intro label="Husnix products" title="Studio products">
        Score a match offline, find a bus in Faisalabad, or explore image prompts. Open a screenshot for a closer look, or try the live app.
      </Intro>
      <div className="container">
        {products.map((product, index) => (
          <article key={product.slug} className="product-spread">
            <ProductPreview product={product} variant="detail" />
            <div>
              <p className="folio-label">0{index + 1} / {product.category}</p>
              <h2>{product.name}</h2>
              <p className="section-copy">{product.summary}</p>
              <p className="project-facts">{product.status}</p>
              <div className="btn-row">
                <a className="btn" href={product.live || product.repo}>{product.live ? "Live demo" : "GitHub"} ↗</a>
                <Link className="btn secondary" href={"/products/" + product.slug} aria-label={"View case study for " + product.name}>View case study →</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <FinalCTASection />
    </>
  );
}
