import { Suspense } from "react";
import { services } from "@/data/services";
import { pageMetadata } from "@/data/metadata";
import { ArrowUpRight, Download, Mail, MessageCircle, Plus } from "lucide-react";
import { company } from "@/data/company";
import ContactForm from "@/components/sections/contact/ContactForm";

export const metadata = pageMetadata("/contact", { title: "Contact", description: "Discuss your project with Hussnain Ali by email, WhatsApp or the Husnix enquiry form." });

const channels = [
  [Mail, "Email", company.email, "mailto:" + company.email],
  [MessageCircle, "WhatsApp", company.phone, company.whatsapp],
];

export default function ContactPage() {
  return (
    <section className="container enquiry">
      <div className="contact-intro">
        <p className="folio-label"><i />Contact Husnix</p>
        <h1>Start a <em>project.</em></h1>
        <p>Who will use it, and what should they be able to do?</p>
        <div className="channels">
          {channels.map(([Icon, label, value, href]) => (
            <a key={label} href={href}>
              <Icon size={21} aria-hidden="true" />
              <span><small>{label}</small>{value}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="contact-bio">
        <p className="contact-owner">Hussnain Ali · Independent developer in Pakistan</p>
        <div className="profiles">
          <a href={company.linkedin}>LinkedIn ↗</a>
          <a href="https://hussnainali-portfolio.vercel.app/">Portfolio ↗</a>
          <a href="https://github.com/hussnain-stack14/">GitHub ↗</a>
        </div>
      </div>
      <div className="contact-panel" id="enquiry" tabIndex={-1}>
        <h2>Project enquiry</h2>
        <p>Fields marked * are required. I’ll reply by email with questions or a proposed next step.</p>
        <Suspense fallback={<p role="status">Loading enquiry form…</p>}>
          <ContactForm options={services.map(({slug, shortName}) => [slug, shortName])} />
        </Suspense>
      </div>
      <details className="brief-help">
        <summary>What should I include in my brief? <Plus size={20}/></summary>
        <p>Describe one task that’s difficult today, the result you want and any constraints such as deadlines or tools you already use.</p>
        <p>For example, “Sales and warehouse staff update separate spreadsheets. We need both teams to see the same stock count after a return.”</p>
        <a href="/project-brief.txt" download><Download size={16}/> Download a blank brief</a>
      </details>
    </section>
  );
}
