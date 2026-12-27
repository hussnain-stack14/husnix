import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import Portfolio from "@/components/sections/Portfolio";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { Intro } from "@/components/sections/Editorial";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata("/studio-work", {
  title: "Studio Work",
  description: "Products, business software and independent projects by Hussnain Ali.",
});

const projects = [


  ["Personal portfolio", "Developer profile", "https://hussnainali-portfolio.vercel.app/", "Review my technical background alongside examples of web development work.", "Live site"],
];

export default function StudioWorkPage() {
  return (
    <>
      <Intro label="Hussnain Ali" title="Studio work">
        Independent products, university projects and design studies. Filter by project type, compare screenshots or open a case study to see how a feature works.
      </Intro>
      <Portfolio />
      <section className="container folio">
        <h2>More from the studio<em aria-hidden="true">.</em></h2>
        {projects.map(([name, description, url, context, label]) => (
          <Link className="directory project-entry" href={url} key={name}>
            <strong>{name}</strong><span><b>{description}</b>{context}</span>
            <small>{label} <ArrowUpRight size={17}/></small>
          </Link>
        ))}
      </section>
      <FinalCTASection />
    </>
  );
}
