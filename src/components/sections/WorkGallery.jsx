"use client";

import Screenshot from "./Screenshot";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

export default function WorkGallery({ items, title }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const current = items[index];

  function step(delta) {
    setIndex(i => (i + delta + items.length) % items.length);
  }

  return (
    <section className="container folio work-gallery">
      <h2>{title}<em aria-hidden="true">.</em></h2>
      <div className="grid-2">
        {items.map((item, i) => (
          <article key={item.image}>
            <button className="work-preview" aria-label={"Open preview of " + item.name} onClick={() => {
              setOpened(true);
              setIndex(i);
              dialog.current.showModal();
            }}>
              <Image src={"/work/" + item.image} alt={item.alt} fill sizes="(max-width: 640px) 95vw, (max-width: 1240px) 48vw, 584px" />
              <span><Expand size={16} /> Open preview</span>
            </button>
            <small>{item.category}</small>
            <h3>{item.name}</h3>
            <p>{item.copy}</p>
            <div className="case-actions">{item.url && <a className="text-link" href={item.url}>
              {item.url.startsWith("https://github.com/") ? "View repository" : "Live demo"} <ArrowUpRight size={16}/>
            </a>}
            {item.repo && <a className="text-link" href={item.repo}>GitHub <ArrowUpRight size={16}/></a>}
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setOpened(false)} aria-label={title} onClick={e => {
        if (e.target === dialog.current) dialog.current.close();
      }} onKeyDown={e => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
        <div className="work-full">
          {opened && <Screenshot key={current.image} src={"/work/" + current.image} alt={current.alt} />}
        </div>
        <div className="work-controls">
          <span aria-live="polite">{index + 1} / {items.length} · {current.name}</span>
          <button aria-label="Previous image" onClick={() => step(-1)}><ArrowLeft/></button>
          <button aria-label="Next image" onClick={() => step(1)}><ArrowRight/></button>
          <button aria-label="Close preview" onClick={() => dialog.current.close()}><X/></button>
        </div>
      </dialog>
    </section>
  );
}
