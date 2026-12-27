"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Wordmark from "./Wordmark";

export default function Header({ links }) {
  const pathname = usePathname();
  const header = useRef(null);
  const toggle = useRef(null);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState("");
  const [notice, setNotice] = useState(true);

  function close() {
    setMobile(false);
    setActive("");
  }

  useEffect(() => {
    function outside(event) {
      if (!header.current?.contains(event.target)) close();
    }
    const breakpoint = matchMedia("(max-width: 900px)");
    breakpoint.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("popstate", close);
    return () => {
      breakpoint.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("popstate", close);
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      {notice && <div className="news-strip">
        <Link href="/studio-work/almadina-tarpal-house">Explore Almadina Tarpal House · View project <ArrowUpRight size={15}/></Link>
        <button aria-label="Dismiss announcement" onClick={() => setNotice(false)}><X size={16}/></button>
      </div>}
      <header className="studio-header" ref={header}
        onPointerLeave={e => { if (e.pointerType === "mouse" && !mobile && !header.current.querySelector(".mega :focus-visible")) setActive(""); }}
        onClick={e => { if (e.target.closest("a")) close(); }}
        onKeyDown={e => {
          if (e.key !== "Escape") return;
          if (active) {
            header.current.querySelector('[aria-expanded="true"].nav-trigger')?.focus();
            setActive("");
          } else if (mobile) {
            close();
            toggle.current.focus();
          }
        }}>
        <div className="container nav-line">
          <Link href="/" aria-label="Husnix home" onMouseEnter={() => setActive("")}><Wordmark/></Link>
          <button className="nav-toggle" ref={toggle} aria-expanded={mobile} aria-controls="primary-nav"
            aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => {setMobile(!mobile); setActive("");}}>
            {mobile ? <X/> : <Menu/>}
          </button>
          <nav id="primary-nav" aria-label="Primary navigation" className={mobile ? "expanded" : ""}>
            {links.map(({ label, href, groups }) => {
              const open = active === href;
              const current = pathname === href || pathname.startsWith(href + "/");
              const id = "panel-" + href.slice(1);
              return (
                <div className="nav-entry" key={href}
                  onPointerEnter={e => { if (!mobile && e.pointerType === "mouse") setActive(groups ? href : ""); }}
                  onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget) && open) setActive(""); }}>
                  <Link href={href} aria-current={pathname === href ? "page" : undefined} className={current ? "current" : ""}>{label}</Link>
                  {groups && <>
                    <button className="nav-trigger" aria-controls={id} aria-label={label + " menu"} aria-expanded={open}
                      onClick={() => setActive(open ? "" : href)}>
                      <ChevronDown size={16}/>
                    </button>
                    <div className="mega" hidden={!open} id={id}>
                      <div className="container mega-columns">
                        {groups.map(({ heading, items }) => (
                          <div key={heading}>
                            <p>{heading}</p>
                            {items.map(item => (
                              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                                {item.image && <Image src={item.image} width={94} height={62} alt=""/>}
                                <span>{item.label}{item.sub && <small>{item.sub}</small>}</span>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                      <Link className="container mega-more" href={href}>View all {label.toLowerCase()} <ArrowUpRight size={16}/></Link>
                    </div>
                  </>}
                </div>
              );
            })}
            <Link className="nav-contact" href="/contact" onMouseEnter={() => setActive("")}>Start a project <ArrowUpRight size={16}/></Link>
          </nav>
        </div>
      </header>
    </>
  );
}
