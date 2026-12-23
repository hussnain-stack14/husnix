import Link from "next/link";
import { mainNavigation } from "@/data/navigation";
import { services } from "@/data/services";
import { company } from "@/data/company";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--color-border)", padding: "64px 0 28px" }}>
      <div className="container">
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1.8fr repeat(3, 1fr)", gap: 40 }}>
          <div>
            <Link href="/" style={{ fontFamily: "var(--font-heading)", fontSize: 24, fontWeight: 800, letterSpacing: ".08em" }}>HUSNIX<span style={{ color: "var(--color-accent)" }}>.</span></Link>
            <p className="section-copy" style={{ maxWidth: 320, marginTop: 20 }}>{company.statement}</p>
          </div>
          <div><h3>Company</h3><Link href="/products" style={{ display: "block", color: "var(--color-muted)", marginTop: 12 }}>Products</Link>{mainNavigation.slice(3).map((item) => <Link key={item.href} href={item.href} style={{ display: "block", color: "var(--color-muted)", marginTop: 12 }}>{item.label}</Link>)}</div>
          <div><h3>Services</h3>{services.map((item) => <Link key={item.slug} href={`/services/${item.slug}`} style={{ display: "block", color: "var(--color-muted)", marginTop: 12 }}>{item.shortName}</Link>)}</div>
          <div className="footer-contact"><h3>Contact</h3>
            <a href={"mailto:" + company.email}>{company.email}</a>
            <a href={company.whatsapp}>WhatsApp {company.phone}</a>
            <a href={company.linkedin}>LinkedIn ↗</a><p className="muted">{company.location}</p><Link href="/contact" style={{ display: "block", marginTop: 12 }}>Project enquiry</Link><a href="https://github.com/hussnain-stack14/" style={{ display: "block", marginTop: 12 }}>GitHub ↗</a><Link href="/privacy-policy" style={{ display: "block", marginTop: 20 }}>Privacy Policy</Link><Link href="/terms" style={{ display: "block", marginTop: 12 }}>Terms</Link></div>
        </div>
        <div style={{ borderTop: "1px solid var(--color-border)", marginTop: 48, paddingTop: 24, color: "var(--color-muted)", fontSize: 13 }}>© 2026 HUSNIX. All rights reserved.</div>
      </div>
    </footer>
  );
}
