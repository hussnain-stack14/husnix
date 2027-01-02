import { ArrowRight } from "lucide-react";
import ProductPreview from "@/components/sections/products/ProductPreview";
import { products } from "@/data/products";
import { pageMetadata } from "@/data/metadata";
import { Chapters } from "@/components/sections/Editorial";
import Link from "next/link";
import FinalCTASection from "@/components/sections/home/FinalCTASection";

export const metadata = pageMetadata("/about", { title: "About", description: "Meet Hussnain Ali, the developer behind Husnix." });

export default function AboutPage() {
  return (
    <>
      <section className="container archive founder">
        <div>
          <p className="eyebrow">About Husnix</p>
          <h1>Hussnain Ali<em aria-hidden="true">.</em></h1>
          <p className="section-copy">I’m a developer based in Pakistan. Husnix is my independent studio for web products and custom business software. You work directly with me from the first sketch through development, testing and handover.</p>
          <ul className="filters" aria-label="Capabilities">{["Next.js interfaces", "Node.js APIs", "Playwright testing"].map(skill => <li className="tag" key={skill}>{skill}</li>)}</ul>
          <div className="btn-row"><Link className="btn" href="/products/crease">See how I built Crease <ArrowRight size={18}/></Link></div>
        </div>
        <figure><ProductPreview product={products.find(p => p.slug === "crease")}/><figcaption>Crease · My offline cricket scoring interface</figcaption></figure>
      </section>
      <section className="container folio">
        <h2>Inside the work<em aria-hidden="true">.</em></h2>
        <div className="grid-2">
          <p className="section-copy">A cricket scorer needs to record every ball, even when the connection drops. For Crease, I used IndexedDB to keep scoring available offline.</p>
          <p className="section-copy">Smart Safar, my final-year project, took on a different challenge. I used Socket.IO to deliver public transit location updates as they happen.</p>
        </div>
        <div className="btn-row"><Link className="btn" href="/studio-work">Explore studio work <ArrowRight size={18}/></Link><a className="btn secondary" href="https://hussnainali-portfolio.vercel.app/">Personal portfolio ↗</a></div>
      </section>
      <Chapters label="Studio practice" title="How I make engineering decisions" items={[
        ["Start with the person using it", "I ask someone to walk me through a real task. What do they check before they commit a change? Which mistakes can they undo? Those answers guide the layout and the data model."],
        ["Choose tools for the constraint", "I use Next.js for browser applications and Node.js for server work. A live transit feed, a local scorecard and a business ledger each need a different approach to storing and sharing data."],
        ["Make the result testable", "For Forge-res, a university restaurant project, I worked with Playwright and Newman. Browser checks cover what a visitor can do, while API checks cover how the server responds."]
      ]}>
        <a className="text-link" href="https://github.com/hussnain-stack14/">View public repositories ↗</a>
      </Chapters>
      <FinalCTASection />
    </>
  );
}
