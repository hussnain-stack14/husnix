import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { company } from "@/data/company";

export default function FinalCTASection({ service }) {
  const href = service ? "/contact?service=" + service.slug : "/contact";
  return (
    <section className="project-invite">
      <div className="container">
        <div>
          <p className="eyebrow">Work with Husnix</p>
          <h2>What are you <em>building?</em></h2>
          <p>Tell me who it’s for and what they need to do. I’ll reply with questions or a suggested first step.</p>
        </div>
        <div className="invite-actions">
          <Link className="btn" href={href}>
            {service ? "Discuss " + service.shortName : "Start a project"} <ArrowRight size={18}/>
          </Link>
          <a href={"mailto:" + company.email}>{company.email}</a>
        </div>
      </div>
    </section>
  );
}
