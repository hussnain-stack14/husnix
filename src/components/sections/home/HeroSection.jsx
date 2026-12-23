"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";

const forms = ["Orbit", "Helix", "Ripple"];

const ribs = Array.from({ length: 240 }, (_, i) => {
  const t = i * Math.PI / 120;
  return { t, c: Math.cos(t), s: Math.sin(t) };
}).sort((a, b) => a.s - b.s);

// Rotate each cross-section before projecting it onto the screen.
function project({ t, c, s }, index, x, y) {
  const twist = t * [1.5, 2.5, 3][index] + 0.4 + x * 1.4 + y * Math.sin(2*t) * .65;
  const a = Math.cos(twist), b = Math.sin(twist);
  const radius = 164 + (index === 2 ? 26 * Math.cos(6*t + x*2) : 0);
  const height = 14 * Math.sin(3*t + index + x);
  const tilt = .69 - y * .11;
  const lift = Math.sqrt(1 - tilt * tilt);
  const matrix = [c*a, tilt*s*a+lift*b, -c*b, -tilt*s*b+lift*a, radius*c, radius*s*tilt+height*lift];
  return 'matrix(' + matrix.map(n => n.toFixed(5)).join(' ') + ')';
}

function Sculpture({ index, hero }) {
  const group = useRef(null);

  useEffect(() => {
    const section = hero.current;
    const shape = group.current;
    const nodes = Array.from(shape.children);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, last = 0;

    function draw(time) {
      const blend = 1 - Math.exp(-Math.min(32, time - last) / 105);
      last = time;
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;
      const settled = Math.hypot(targetX - x, targetY - y) < .001;
      if (settled) {
        x = targetX;
        y = targetY;
      }
      shape.setAttribute("transform", "rotate(" + (-24 + 19*x) + ")");
      nodes.forEach((node, i) => node.setAttribute("transform", project(ribs[i], index, x, y)));
      frame = settled ? 0 : requestAnimationFrame(draw);
    }

    function reset() {
      targetX = targetY = 0;
      if (motion.matches) x = y = 0;
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function follow(event) {
      if (motion.matches || event.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      targetX = 2 * (event.clientX - rect.left) / rect.width - 1;
      targetY = 2 * (event.clientY - rect.top) / rect.height - 1;
      if (!frame) frame = requestAnimationFrame(draw);
    }

    section.addEventListener("pointermove", follow);
    section.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", follow);
      section.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
    };
  }, [hero, index]);

  return (
    <svg viewBox="-310 -270 620 540" aria-hidden="true">
      <g ref={group} transform="rotate(-24)" stroke="currentColor" strokeWidth="1.6" fill="var(--color-background)">
        {ribs.map((rib, i) => (
          <ellipse key={i} rx="108" ry="64" vectorEffect="non-scaling-stroke" transform={project(rib, index, 0, 0)} />
        ))}
      </g>
    </svg>
  );
}
export default function HeroSection() {
  const hero = useRef(null);
  const [index, setIndex] = useState(0);
  return (
    <section ref={hero} className="container introduction">
      <div>
        <div className="folio-label"><i /> Hussnain Ali · Pakistan</div>
        <h1>Independent<br />software <em>studio.</em></h1>
        <p>Husnix designs and builds web applications, business tools and digital products for founders and teams.</p>
        <div className="btn-row">
          <Link className="btn" href="#work">Explore work <ArrowDown size={18}/></Link>
          <Link className="btn secondary" href="/contact">Start a project <ArrowUpRight size={18}/></Link>
        </div>
      </div>
      <figure className="study">
        <Sculpture hero={hero} key={index} index={index} />
        <figcaption>
          <button aria-label="Previous artwork" onClick={()=>setIndex((index+2)%3)}><ArrowLeft size={16}/></button>
          <span aria-live="polite">Fig. 0{index+1} / {forms[index]}</span>
          <button aria-label="Next artwork" onClick={()=>setIndex((index+1)%3)}><ArrowRight size={16}/></button>
        </figcaption>
      </figure>
    </section>
  );
}


