import ServiceIcon from "@/components/sections/ServiceIcon";
import { pageMetadata } from "@/data/metadata";
import WorkGallery from "@/components/sections/WorkGallery";
import { concepts } from "@/data/work";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { services } from "@/data/services";

export const metadata = pageMetadata("/services", { title: "Services", description: "Compare six software engineering services through example projects and acceptance tests." });

export default function ServicesPage() {
  return (
    <>
      <section className="container archive service-intro">
        <div>
          <p className="eyebrow">Services</p>
          <h1>Software for daily operations<em aria-hidden="true">.</em></h1>
        </div>
        <div>
          <p className="section-copy">Start with one task that takes too long. I’ll help you decide whether to build a new tool, improve an existing app or connect the systems you already use.</p>
          <div className="btn-row"><Link className="btn" href="/contact">Start a project <ArrowRight size={18}/></Link></div>
        </div>
      </section>
      <section className="container folio">
        <h2>Engineering services<em aria-hidden="true">.</em></h2>
        <div className="service-cards">
        {services.map(service => (
          <Link className="service-card" href={"/services/" + service.slug} key={service.slug}>
            <ServiceIcon name={service.icon}/>
            <h3>{service.shortName}</h3>
            <p>{service.summary}</p>
            <span>View service <ArrowRight size={16}/></span>
          </Link>
        ))}
        </div>
      </section>
      <WorkGallery title="Interface examples" items={concepts} />
      <section className="container folio service-faq">
        <h2>Before we start<em aria-hidden="true">.</em></h2>
        <details><summary>What if I’m unsure which service fits?</summary><p>Choose “Not sure / other” on the enquiry form. Describe who does the work, which tools they use and what slows them down.</p></details>
        <details><summary>Can we start with an existing system?</summary><p>Yes. A sample export or a screenshot with private details removed helps identify what can stay, what needs to connect and where a small change might be enough.</p></details>
        <details><summary>How do we agree on scope and support?</summary><p>We define the first workflow, the test it must pass and what you need at handover. Before release, we agree who will monitor it and which updates need separate support.</p></details>
      </section>
      <FinalCTASection />
    </>
  );
}
