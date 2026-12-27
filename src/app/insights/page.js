import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { Intro } from "@/components/sections/Editorial";
import { insights, byline } from "@/data/insights";

export const metadata = pageMetadata("/insights", { title: "Insights", description: "Worked examples for evaluating automation, designing shared accounts and managing change in software." });

export default function InsightsPage() {
  return (
    <>
      <Intro label="Insights" title="Engineering notes">
        A collection of decisions worth discussing before development starts. Each article follows one example from a product question to a test you can run.
      </Intro>
      <section className="container reading-list">
        {insights.map(article => (
          <Link href={"/insights/" + article.slug} key={article.slug}>
            <span className="eyebrow">{article.category}</span>
            <div><h2>{article.title}</h2><div className="byline">{byline(article)}</div><p>{article.summary}</p><span className="text-link">Read article →</span></div>
          </Link>
        ))}
      </section>
    </>
  );
}
