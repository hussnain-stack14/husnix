"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import EnquiryLink from "./EnquiryLink";
import Wordmark from "./Wordmark";

export default function Header({ links }) {
  const pathname = usePathname();
  const header = useRef(null);
  const pinned = useRef("");
  const toggle = useRef(null);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState("");

  function close() {
    pinned.current = "";
    setMobile(false);
    setActive("");
  }

  useEffect(() => {
    function escape(event) {
      if (event.key !== "Escape") return;
      if (active) {
        if (header.current.contains(document.activeElement)) {
          header.current.querySelector('.nav-trigger[aria-expanded="true"]')?.focus();
        }
        pinned.current = "";
        setActive("");
      } else if (mobile) {
        close();
        toggle.current.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [active, mobile]);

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
      <header className="studio-header" ref={header}
        onPointerLeave={e => { if (e.pointerType === "mouse" && !mobile && !header.current.querySelector(".mega :focus-visible")) close(); }}
        onClick={e => { if (e.target.closest("a")) close(); }}>
        <div className="container nav-line">
          <Link href="/" aria-label="Husnix home" onMouseEnter={() => { if (!mobile) setActive(""); }}><Wordmark/></Link>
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
                  onPointerEnter={e => { if (!mobile && e.pointerType === "mouse") { pinned.current = ""; setActive(groups ? href : ""); } }}
                  onBlur={e => { if (!mobile && open && !e.currentTarget.contains(e.relatedTarget)) setActive(""); }}>
                  <Link href={href} aria-current={pathname === href ? "page" : undefined} className={current ? "current" : ""}>{label}</Link>
                  {groups && <>
                    <button className="nav-trigger" aria-controls={id} aria-label={label + " menu"} aria-expanded={open}
                      onClick={event => {
                        const hoverOpen = !mobile && event.detail > 0 && event.nativeEvent.pointerType === "mouse" && pinned.current !== href;
                        const next = !open || hoverOpen ? href : "";
                        pinned.current = next;
                        setActive(next);
                      }}>
                      <ChevronDown size={16}/>
                    </button>
                    <div className="mega" hidden={!open} id={id}>
                      <div className="container mega-columns" style={{ "--columns": groups.length }}>
                        {groups.map(({ heading, items }) => (
                          <div key={heading}>
                            <p>{heading}</p>
                            {items.map(item => (
                              <Link key={item.href} href={item.href === "/contact" && pathname.startsWith("/services/") ? "/contact?service=" + pathname.split("/")[2] : item.href} aria-current={pathname === item.href ? "page" : undefined}>
                                {item.image && <Image src={item.image} width={94} height={62} alt=""/>}
                                <span><span className="mega-title">{item.label}</span>{item.sub && <small>{item.sub}</small>}</span>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                      <Link className="container mega-more" href={href}>View all {label.toLowerCase()} <ArrowRight size={16}/></Link>
                    </div>
                  </>}
                </div>
              );
            })}
            <EnquiryLink className="btn nav-contact" onMouseEnter={() => { if (!mobile) setActive(""); }}>Start a project <ArrowRight size={16}/></EnquiryLink>
          </nav>
        </div>
      </header>
    </>
  );
}
