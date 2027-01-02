import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProductPreview from "@/components/sections/products/ProductPreview";
import { products } from "@/data/products";

import { almadina } from "@/data/work";

const featured = [almadina, products.find(p => p.slug === "crease")];

export default function ShowcaseSection({ archive = false, items = featured }) {
  return (
    <section className="container folio work-gallery" id="work">
      <div className="folio-heading">
        <h2>{archive ? "Case studies" : "Selected work"}<em aria-hidden="true">.</em></h2>
        <Link href={archive ? "https://github.com/hussnain-stack14/" : "/studio-work"}>
          {archive ? "GitHub profile" : "View all work"} {archive ? <ArrowUpRight size={18}/> : <ArrowRight size={18}/>}
        </Link>
      </div>
      <div className="grid-2">
        {items.map(product => (
          <article key={product.slug}>
            <ProductPreview product={product}/>
            <small>{product.status}</small>
            <h3>{product.name}</h3>
            <p>{product.result}</p>
            <div className="case-actions">
              <Link href={(product.slug === almadina.slug ? "/studio-work/" : "/products/") + product.slug} aria-label={"View case study for " + product.name}>View case study <ArrowRight size={17}/></Link>
              <a href={product.live} aria-label={"Live demo for " + product.name}>Live demo <ArrowUpRight size={17}/></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
