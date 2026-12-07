import Link from "next/link";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { careers } from "@/data/careers";

export const metadata = { title: "Careers", description: "Build meaningful software and grow with HUSNIX." };

export default function CareersPage() {
  return (
    <>
      <section className="page-hero"><Container><p className="eyebrow">Careers at HUSNIX</p><h1>Build the future with us.</h1><p className="section-copy">Join a team that values clarity, ownership and continuous improvement.</p></Container></section>
      <section className="section"><Container><SectionHeading eyebrow="Open Positions" title="No open positions right now." /><p className="section-copy">We are not advertising vacancies. Qualified candidates may share their interest and approved application details through the contact page.</p><div className="btn-row"><Link className="btn" href="/contact">Share Your Interest</Link></div></Container></section>
    </>
  );
}
