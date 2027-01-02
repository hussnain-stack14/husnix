import { ArrowRight, ArrowUpRight } from "lucide-react";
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
      <Intro label="Products" title="Built at Husnix">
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
                <Link className="btn" href={"/products/" + product.slug} aria-label={"View case study for " + product.name}>View case study <ArrowRight size={17}/></Link>
                <a className="btn secondary" href={product.live} aria-label={"Live demo for " + product.name}>Live demo <ArrowUpRight size={17}/></a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <FinalCTASection />
    </>
  );
}
