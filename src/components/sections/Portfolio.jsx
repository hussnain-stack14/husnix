"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { work, almadina, concepts } from "@/data/work";
import ShowcaseSection from "./home/ShowcaseSection";
import WorkGallery from "./WorkGallery";

const filters = ["All work", "Products", "Business websites", "University projects", "Concepts"];
const cases = [...products, almadina];
const sites = [...work, ...concepts.map(item => ({ ...item, group: "Concepts" }))];

export default function Portfolio() {
  const [filter, setFilter] = useState("All work");
  const all = filter === "All work";
  const studies = cases.filter(item => all ||
    (filter === "Products" && item !== almadina) ||
    (filter === "Business websites" && item === almadina) ||
    (filter === "University projects" && item.status === "University project"));
  const examples = sites.filter(item => all || (item.group || "Business websites") === filter);
  const count = studies.length + examples.length;

  return (
    <>
      <div className="container portfolio-filter" role="group" aria-label="Filter work">
        {filters.map(label => (
          <button type="button" key={label} aria-pressed={filter === label}
            onClick={() => setFilter(label)}>{label}</button>
        ))}
        <span role="status">{count} {count === 1 ? "project" : "projects"}</span>
      </div>
      {studies.length > 0 && <ShowcaseSection archive items={studies}/>}
      {examples.length > 0 && <WorkGallery key={filter} title={filter === "Concepts" ? "Interface concepts" : "Web projects"} items={examples}/>}
    </>
  );
}
