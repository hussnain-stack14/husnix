import { company } from "@/data/company";
import Link from "next/link";
import ContactForm from "@/components/sections/contact/ContactForm";
import { Intro, Chapters } from "@/components/sections/Editorial";

export const metadata = { title: "Contact", description: "Prepare a project brief for Hussnain Ali with your main workflow, constraints and launch goals." };

export default function ContactPage() {
  return (
    <>
      <Intro label="Contact Husnix" title="Start a project">
        Tell me who will use the software and what they need to finish. A short description of the current process is enough to start.
      </Intro>
      <section className="container enquiry">
        <div>
          <h2>Project enquiry</h2>
          <p>Only the fields marked * are required.</p>
          <ContactForm />
          <a className="text-link" href="/project-brief.txt" download>Download a blank brief ↓</a>
        </div>
        <aside>
          <h2>Hussnain Ali</h2>
          <p>Independent developer · Pakistan</p>
          <a className="direct" href={company.whatsapp}>WhatsApp ↗<small>{company.phone}</small></a>
          <a className="direct" href={"mailto:" + company.email}>Email me ↗<small>{company.email}</small></a>
          <a href={company.linkedin}>LinkedIn ↗</a>
          <a href="https://hussnainali-portfolio.vercel.app/">Personal portfolio ↗</a>
          <a href="https://github.com/hussnain-stack14/">GitHub profile ↗</a>
          <Link href="/privacy-policy">Privacy policy →</Link>
        </aside>
      </section>
      <Chapters label="Brief guide" title="A useful first message" items={[
        ["Describe the bottleneck", "For example, “Our sales and warehouse teams update separate spreadsheets. When a customer returns part of an order, stock counts disagree.”"],
        ["Define a successful result", "Try a concrete check, such as “After a return, both teams should see the same quantity and be able to trace the change to an order.”"],
        ["Name the constraints", "Include an existing platform, a fixed launch date or a budget range if you have one. Use sample records and leave confidential details out."]
      ]}/>
    </>
  );
}
