import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProductPreview from "@/components/sections/products/ProductPreview";
import { products } from "@/data/products";

export default function ShowcaseSection({ archive = false }) {
  return (
    <section className="container folio" id="work">
      <div className="folio-heading">
        <h2>Selected work<em>.</em></h2>
        <Link href={archive ? "https://github.com/hussnain-stack14/" : "/studio-work"}>
          {archive ? "GitHub profile" : "View all work"} <ArrowUpRight size={18}/>
        </Link>
      </div>
      <div className="grid-2">
        {products.map(product => (
          <article key={product.slug}>
            <ProductPreview product={product}/>
            <div className="study-links">
              <Link href={"/products/" + product.slug}>
                <h3>{product.name} <ArrowUpRight size={20}/></h3>
                <p>{product.category}</p>
              </Link>
              <a className="btn secondary" href={product.live || product.repo} aria-label={(product.live ? "Live demo for " : "GitHub for ") + product.name}>
                {product.live ? "Live demo" : "GitHub"} ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
