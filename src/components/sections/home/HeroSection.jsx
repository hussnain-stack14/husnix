"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";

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

function Sculpture({ index, hero, paused }) {
  const group = useRef(null);

  useEffect(() => {
    const section = hero.current;
    const shape = group.current;
    const nodes = Array.from(shape.children);
    const svg = shape.ownerSVGElement;
    if (paused) return;

    let visible = false, frame = 0, last = 0, elapsed = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0, followUntil = 0;

    function draw(time) {
      frame = requestAnimationFrame(draw);
      // Limit idle redraws of the 240 SVG ribs to roughly 30 fps.
      const tracking = time < followUntil;
      if (!tracking && time - last < 32) return;
      const dt = Math.min(time - last, 64);
      last = time;
      elapsed += dt / 1000;
      if (!tracking) {
        targetX = .52 * Math.sin(elapsed * .74);
        targetY = .46 * Math.sin(elapsed * 1.08);
      }
      const blend = 1 - Math.exp(-dt / (tracking ? 95 : 360));
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;
      shape.setAttribute("transform", "rotate(" + (-24 + 19*x) + ")");
      nodes.forEach((node, i) => node.setAttribute("transform", project(ribs[i], index, x, y)));
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    }

    function follow(event) {
      const touch = event.pointerType === "touch";
      if (!event.isPrimary || (touch && !svg.contains(event.target))) return;
      const rect = (touch ? svg : section).getBoundingClientRect();
      const clamp = value => Math.max(-1, Math.min(1, value));
      targetX = clamp(2 * (event.clientX - rect.left) / rect.width - 1);
      targetY = clamp(2 * (event.clientY - rect.top) / rect.height - 1);
      followUntil = performance.now() + (touch ? 650 : 1400);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    document.addEventListener("visibilitychange", sync);
    section.addEventListener("pointerdown", follow, { passive: true });
    section.addEventListener("pointermove", follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      section.removeEventListener("pointerdown", follow);
      section.removeEventListener("pointermove", follow);
    };
  }, [hero, index, paused]);
  return (
    <svg style={{ touchAction: "pan-y pinch-zoom" }} viewBox="-310 -270 620 540" aria-hidden="true">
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
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    preference.addEventListener("change", sync);
    sync();
    return () => preference.removeEventListener("change", sync);
  }, []);
  return (
    <section ref={hero} className="container introduction">
      <div>
        <div className="folio-label"><i /> Husnix · Independent software studio</div>
        <h1>Simpler operations<br />with <em>custom software.</em></h1>
        <p>I build web apps for teams that track orders, manage stock and handle customer requests across too many spreadsheets.</p>
        <div className="btn-row">
          <Link className="btn" href="/contact">Start a project <ArrowRight size={18}/></Link>
          <Link className="btn secondary" href="#work">View selected work <ArrowDown size={18}/></Link>
        </div>
      </div>
      <figure className="study">
        <Sculpture paused={paused} hero={hero} key={index} index={index} />
        <figcaption>
          <button aria-label="Previous artwork" onClick={()=>setIndex((index+2)%3)}><ArrowLeft size={16}/></button>
          <span aria-live="polite">Fig. 0{index+1} / {forms[index]}</span>
          <button aria-label="Next artwork" onClick={()=>setIndex((index+1)%3)}><ArrowRight size={16}/></button>
          <button aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16}/> : <Pause size={16}/>}
          </button>
        </figcaption>
      </figure>
    </section>
  );
}
