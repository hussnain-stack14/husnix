"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function StudioGrid() {
  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((project) => project.category === active);
  return (
    <>
      <div className="filters" aria-label="Filter studio projects">
        {categories.map((category) => <button type="button" key={category} className={`tag ${active === category ? "active" : ""}`} onClick={() => setActive(category)} aria-pressed={active === category}>{category}</button>)}
      </div>
      <div className="grid-3">
        {visible.map((project) => <Link className="card" href={`/studio-work/${project.slug}`} key={project.slug}><div className="mock-panel" style={{ minHeight: 180, marginBottom: 20 }}><div className="mock-screen"><div className="window-heading"><b /><span /></div><div className="mock-lines"><i /><i /><i /></div></div></div><span className="tag">{project.projectType}</span><h3>{project.name}</h3><p>{project.industry} · {project.summary}</p><div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 16 }}>{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div><p className="eyebrow" style={{ marginTop: 18 }}>View Case Study →</p></Link>)}
      </div>
    </>
  );
}
