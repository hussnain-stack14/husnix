import { notFound } from "next/navigation";
import DetailTemplate from "@/components/sections/DetailTemplate";
import { insights } from "@/data/insights";

export function generateStaticParams() { return insights.map((article) => ({ slug: article.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.summary } : {};
}
export default async function InsightDetail({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();
  return <DetailTemplate eyebrow={article.category} title={article.title} summary={article.summary} items={[article.date, "HUSNIX Engineering"]} backHref="/insights" backLabel="← All Insights" />;
}
