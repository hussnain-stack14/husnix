"use client";

import Screenshot from "../Screenshot";
import Image from "next/image";
import { useRef, useState } from "react";
import { Expand, Monitor, Tablet, Smartphone, X, ZoomIn, ZoomOut } from "lucide-react";

const devices = [
  ["desktop", Monitor],
  ["tablet", Tablet],
  ["phone", Smartphone],
];

export default function ProductPreview({ product, variant = "card" }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const [zoom, setZoom] = useState(false);
  const frame = variant === "detail" ? "product-detail-preview" : "product-card-preview";
  const src = device => "/products/" + product.screens + "-" + device + ".jpg";
  const device = devices[index][0];

  function select(next) {
    setZoom(false);
    const selected = (next + devices.length) % devices.length;
    setIndex(selected);
    if (dialog.current.open) dialog.current.querySelectorAll(".device-picker button")[selected]?.focus();
  }

  return (
    <>
      <button type="button" aria-label={"Open preview of " + product.name} aria-haspopup="dialog"
        className={frame + " preview-trigger " + (product.screens ? "device-stage " + product.screens : "has-product-image")}
        onClick={() => {
          setOpened(true);
          const initial = window.innerWidth < 640 && product.screens ? 2 : 0;
          select(initial);
          dialog.current.showModal();
          dialog.current.querySelectorAll(".device-picker button")[initial]?.focus({ preventScroll: true });
        }}>
        {product.screens ? (
          <span className="device-set">
            {devices.map(([name]) => (
              <span key={name} className={"screen-" + name}>
                <Image src={src(name)} alt="" fill unoptimized />
              </span>
            ))}
          </span>
        ) : (
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 900px) 100vw, 55vw" className="product-preview-image" />
        )}
        <span className="expand-product"><Expand size={16}/> Open preview</span>
      </button>
      <dialog ref={dialog} onClose={() => setOpened(false)} className="screen-viewer" aria-label={product.name + " screenshots"}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (!product.screens || zoom) return;
          if (event.key === "ArrowLeft") select(index - 1);
          if (event.key === "ArrowRight") select(index + 1);
        }}>
        <div className="viewer-bar">
          <strong>{product.name}</strong>
          {product.screens && <div className="device-picker">
            {devices.map(([name, Icon], i) => (
              <button key={name} aria-label={name} aria-pressed={index === i} onClick={() => select(i)}>
                <Icon size={18}/><span>{name}</span>
              </button>
            ))}
          </div>}
          <button aria-label={zoom ? "Fit to screen" : "Zoom in"} onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut size={20}/> : <ZoomIn size={20}/>}
          </button>
          <button aria-label="Close preview" onClick={() => dialog.current.close()}><X size={21}/></button>
        </div>
        <div key={device} className={"viewer-image" + (zoom ? " zoomed" : "")} tabIndex={zoom ? 0 : undefined}>
          {opened && <Screenshot src={product.screens ? src(device) : product.image}
            alt={product.screens ? product.name + " on " + device : product.imageAlt}/> }
        </div>
      </dialog>
    </>
  );
}
