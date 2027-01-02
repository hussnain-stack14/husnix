import { ArrowRight } from "lucide-react";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { Intro } from "@/components/sections/Editorial";
import { insights, byline } from "@/data/insights";

export const metadata = pageMetadata("/insights", { title: "Insights", description: "Worked examples for evaluating automation, designing shared accounts and managing change in software." });

export default function InsightsPage() {
  return (
    <>
      <Intro label="Insights" title="Engineering notes">
        How do you score a match offline or tell when a bus location is out of date? Each note explores a design decision and a way to test it.
      </Intro>
      <section className="container reading-list">
        {insights.map(article => (
          <Link href={"/insights/" + article.slug} key={article.slug}>
            <span className="eyebrow">{article.category}</span>
            <div><h2>{article.title}</h2><div className="byline">{byline(article)}</div><p>{article.summary}</p></div>
            <ArrowRight aria-hidden="true"/>
          </Link>
        ))}
      </section>
      <FinalCTASection/>
    </>
  );
}
