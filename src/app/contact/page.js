import Container from "@/components/layout/Container";
import ContactForm from "@/components/sections/contact/ContactForm";
import { company } from "@/data/company";

export const metadata = { title: "Contact", description: "Start a project or discuss a software opportunity with HUSNIX." };

export default function ContactPage() {
  return (
    <>
      <section className="page-hero"><Container><p className="eyebrow">Contact HUSNIX</p><h1>Let&apos;s build something meaningful.</h1><p className="section-copy">Share your software idea, business requirements or integration challenge. We will use the details to understand where HUSNIX can help.</p></Container></section>
      <section className="section"><Container><div className="detail-layout"><ContactForm /><aside className="aside"><p className="eyebrow">Project Enquiries</p><h3>Send project details</h3><p>{company.location}</p><p className="muted">No verified direct email or response-time commitment is published.</p></aside></div></Container></section>
    </>
  );
}
