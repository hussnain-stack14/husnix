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
            <h3>Company</h3>
            {mainNavigation.slice(2).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
          <div>
            <h3>Services</h3>
            {services.map(item => <Link key={item.slug} href={"/services/" + item.slug}>{item.shortName}</Link>)}
          </div>
          <div className="footer-contact">
            <h3>Contact</h3>
            <Link href="/contact">Project enquiry</Link>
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
    </footer>
  );
}
