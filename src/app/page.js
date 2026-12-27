import { pageMetadata } from "@/data/metadata";
import { Chapters } from "@/components/sections/Editorial";
import WorkGallery from "@/components/sections/WorkGallery";
import { work } from "@/data/work";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/sections/home/HeroSection";
import ShowcaseSection from "@/components/sections/home/ShowcaseSection";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { services } from "@/data/services";

export const metadata = pageMetadata("/", { title: { absolute: "HUSNIX | Independent Software Studio" }, description: "Explore web applications, business tools and software projects by Hussnain Ali in Pakistan." });

export default function Home() {
  return (
    <>
      <HeroSection />
      <ShowcaseSection />
      <WorkGallery title="Website designs" items={work.slice(0, 2)} />
      <section className="container folio">
        <h2>Services<em>.</em></h2>
        {services.map(service => (
          <Link key={service.slug} className="directory" href={`/services/${service.slug}`}>
            <strong>{service.shortName}</strong><span>{service.capability}</span><ArrowUpRight/>
          </Link>
        ))}
      </section>
      <Chapters label="Working together" title="From a rough brief to a first release" items={[
        ["Describe one working day", "Show me where the current process slows down. A sample order, a blank form or a sketch of the screen is enough to begin."],
        ["Try the important part first", "We choose one task and agree on what a successful result looks like. A small working version lets the people who do that task spot missing steps early."],
        ["Check the handover", "Before release, we walk through the main task and a failure case together. The handover covers how to run the software, what to monitor and which improvements can wait."]
      ]}>
        <Link className="text-link" href="/about">Meet Hussnain Ali →</Link>
      </Chapters>
      <FinalCTASection />
    </>
  );
}
