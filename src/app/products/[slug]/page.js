import { pageMetadata } from "@/data/metadata";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/sections/CaseStudy";
import { ReadNext } from "@/components/sections/Editorial";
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
    <CaseStudy product={product}>
      <ReadNext label="Next product" href={"/products/" + next.slug} title={next.name} />
    </CaseStudy>
  );
}
