import { notFound } from "next/navigation";
import { Intro, ReadNext } from "@/components/sections/Editorial";
import { insights } from "@/data/insights";

export function generateStaticParams() { return insights.map(({ slug }) => ({ slug })); }

async function getArticle(params) {
  const { slug } = await params;
  return insights.find(item => item.slug === slug) || notFound();
}

export async function generateMetadata({ params }) {
  const article = await getArticle(params);
  return { title: article.title, description: article.summary };
}

export default async function InsightDetail({ params }) {
  const article = await getArticle(params);
  return (
    <article>
      <Intro label="All insights" back="/insights" title={article.title}>{article.summary}</Intro>
      <div className="container essay">
        <nav aria-label="In this article">
          <p className="eyebrow">{article.category}</p>
          {article.sections.map(([title], i) => <a key={title} href={"#part-" + i}>{title}</a>)}
        </nav>
        <div>
          <p className="folio-label">{article.heading}</p>
          {article.sections.map(([title, copy], i) => (
            <section key={title} id={"part-" + i}><h2>{title}</h2><p>{copy}</p></section>
          ))}
        </div>
      </div>
      <ReadNext label="Related work" href={article.path} title={article.related}/>
    </article>
  );
}
