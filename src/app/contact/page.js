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
          {process.env.CONTACT_FORM_ENDPOINT ? <ContactForm /> : (
            <>
              <h2>Prepare your brief</h2>
              <p>Online enquiries are currently unavailable. Download the blank template and fill it in on your device. Nothing is sent to the studio.</p>
              <a className="btn" href="/project-brief.txt" download>Download brief (.txt) ↓</a>
            </>
          )}
        </div>
        <aside>
          <h2>Hussnain Ali</h2>
          <p>Independent developer · Pakistan</p>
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
