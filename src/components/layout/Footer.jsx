import EnquiryLink from "./EnquiryLink";
import Link from "next/link";
import Wordmark from "./Wordmark";
import { mainNavigation } from "@/data/navigation";
import { services } from "@/data/services";
import { company } from "@/data/company";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" aria-label="Husnix home"><Wordmark /></Link>
            <p>{company.statement}</p>
          </div>
          <div>
            <h2>Company</h2>
            {mainNavigation.slice(2).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
          <div>
            <h2>Services</h2>
            {services.map(item => <Link key={item.slug} href={"/services/" + item.slug}>{item.shortName}</Link>)}
          </div>
          <div className="footer-contact">
            <h2>Contact</h2>
            <EnquiryLink>Project enquiry</EnquiryLink>
            <a href={"mailto:" + company.email}>{company.email}</a>
            <a href={company.whatsapp}>WhatsApp {company.phone}</a>
            <a href={company.linkedin}>LinkedIn ↗</a>
            <a href="https://github.com/hussnain-stack14/">GitHub ↗</a>
          </div>
        </div>
        <div className="footer-legal">
          <span>© 2026 HUSNIX. All rights reserved.</span>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
        <a className="whatsapp-float" href={company.whatsapp} aria-label="Chat with Hussnain on WhatsApp" title="Chat on WhatsApp">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 17.3a10 10 0 1 1 3 3L2 22Z" fill="none" stroke="currentColor" strokeWidth="1.7"/>
            <path fill="currentColor" d="M8 6.5c-.6 0-1.6 1.2-1.6 2.6 0 3.3 5.3 8.4 8.8 8.4 1.6 0 2.6-1.1 2.6-2.4 0-.4-2.7-1.8-3.1-1.6l-1.2 1.4c-1.6-.6-3.3-2.1-4-3.7l1-1.3c.2-.4-1-3.4-1.4-3.4Z"/>
          </svg>
        </a>
    </footer>
  );
}
