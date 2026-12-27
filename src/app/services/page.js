import { pageMetadata } from "@/data/metadata";
import WorkGallery from "@/components/sections/WorkGallery";
import { concepts } from "@/data/work";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Intro } from "@/components/sections/Editorial";
import FinalCTASection from "@/components/sections/home/FinalCTASection";
import { services } from "@/data/services";

export const metadata = pageMetadata("/services", { title: "Services", description: "Compare six software engineering services through example projects and acceptance tests." });

export default function ServicesPage() {
  return (
    <>
      <Intro label="Services" title="Software for daily operations">
        Start with the task that costs your team time or frustrates a customer. Each service below walks through a project decision and a concrete test for success. Before development, we agree on the screens, integrations and handover notes you need. We also decide who will monitor the release and which fixes or updates need ongoing support.
      </Intro>
      <div className="container service-start"><Link className="btn" href="/contact">Start a project →</Link></div>
      <section className="container folio">
        <h2>Engineering services<em>.</em></h2>
        {services.map(service => (
          <Link className="directory" href={"/services/" + service.slug} key={service.slug}>
            <strong>{service.name}</strong><span>{service.summary}</span><ArrowRight/>
          </Link>
        ))}
      </section>
      <WorkGallery title="Interface examples" items={concepts} />
      <FinalCTASection />
    </>
  );
}
