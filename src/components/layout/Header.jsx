"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { mainNavigation } from "@/data/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return (
    <header className="site-header">
      <div className="container" style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" onClick={()=>setOpen(false)} aria-label="HUSNIX home" style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 22, letterSpacing: ".08em" }}>
          <span className="wordmark"><svg width="35" height="32" viewBox="0 0 35 32" aria-hidden="true"><path fill="currentColor" d="M7 1h9L9 31H0zm19 0h9l-7 30h-9zM14 12h9l-2 8h-9z"/></svg>HUSNIX</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {mainNavigation.map((item) => <Link key={item.href} href={item.href} className={isActive(item.href) ? "active" : ""} style={{ color: "var(--color-muted)", fontSize: 14 }}>{item.label}</Link>)}
        </nav>
        <Link className="header-cta" href="/contact" style={{ display: "flex", minHeight: 42, alignItems: "center", gap: 8, border: "1px solid var(--color-primary)", borderRadius: 7, background: "var(--color-primary)", padding: "10px 14px", fontSize: 14, fontWeight: 700 }}>
          Start a project <ArrowUpRight size={16} />
        </Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} style={{ display: "none", border: 0, background: "transparent", color: "var(--color-text)" }}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {mainNavigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} style={{ padding: "12px 0", borderBottom: "1px solid var(--color-border)" }}>{item.label}</Link>)}
          <Link className="mobile-project-link" href="/contact" onClick={() => setOpen(false)}>Start a project <ArrowUpRight size={16} /></Link>
        </nav>
      )}
    </header>
  );
}

