import ServiceIcon from "@/components/sections/ServiceIcon";
import { pageMetadata } from "@/data/metadata";
import { Chapters } from "@/components/sections/Editorial";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroSection from "@/components/sections/home/HeroSection";
import ShowcaseSection from "@/components/sections/home/ShowcaseSection";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { services } from "@/data/services";

export const metadata = pageMetadata("/", { title: { absolute: "HUSNIX | Independent Software Studio" }, description: "Explore web applications, business tools and software projects by Hussnain Ali in Pakistan." });

export default function Home() {
  return (
    <>
      <HeroSection />
      <section className="container folio">
        <div className="folio-heading"><h2>What I build<em aria-hidden="true">.</em></h2><Link href="/services">All services →</Link></div>
        {services.filter(s => ["custom-software", "web-applications", "ai-automation"].includes(s.slug)).map(service => (
          <Link key={service.slug} className="directory" href={`/services/${service.slug}`}>
            <strong className="capability"><ServiceIcon name={service.icon}/>{service.shortName}</strong><span>{service.capability}</span><ArrowRight/>
          </Link>
        ))}
      </section>
      <ShowcaseSection />
      <Chapters label="Working together" title="From a rough brief to a first release" items={[
        ["Describe one working day", "Show me where the current process slows down. A sample order, a blank form or a sketch of the screen is enough to begin."],
        ["Try the important part first", "We choose one task and agree on what a successful result looks like. A small working version lets the people who do that task spot missing steps early."],
        ["Check the handover", "Before release, we walk through the main task and a failure case together. The handover covers how to run the software, what to monitor and who handles support."]
      ]} />
      <section className="container folio founder-note">
        <div><p className="eyebrow">Your developer</p><h2>Hussnain Ali<em aria-hidden="true">.</em></h2></div>
        <div>
          <p className="section-copy">I run Husnix from Pakistan. I built Crease for offline scoring and Smart Safar for live transit updates. You’ll work directly with me from the first sketch through handover.</p>
          <div className="case-actions"><Link href="/about">About me →</Link><a href="https://github.com/hussnain-stack14/">GitHub ↗</a></div>
        </div>
      </section>
      <FinalCTASection />
    </>
  );
}
