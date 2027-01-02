"use client";

import { Suspense } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import { products } from "@/data/products";
import { work, almadina, concepts } from "@/data/work";
import ShowcaseSection from "./home/ShowcaseSection";
import WorkGallery from "./WorkGallery";

const filters = ["All work", "Products", "Business websites", "University projects", "Concepts"];
const cases = [...products, almadina];
const sites = [...work, ...concepts.map(item => ({ ...item, group: "Concepts" }))];

export default function Portfolio() {
  return <Suspense fallback={<Gallery/>}><FilteredPortfolio/></Suspense>;
}

function FilteredPortfolio() {
  const path = usePathname();
  const search = useSearchParams();
  const slug = label => label.toLowerCase().replaceAll(" ", "-");
  const filter = filters.find(label => slug(label) === search.get("type")) || filters[0];
  function setFilter(label) {
    if (label === filter) return;
    const params = new URLSearchParams(search);
    if (label === filters[0]) params.delete("type");
    else params.set("type", slug(label));
    window.history.pushState(null, "", path + (params.size ? "?" + params.toString() : ""));
  }
  return <Gallery filter={filter} setFilter={setFilter}/>;
}

function Gallery({ filter = filters[0], setFilter }) {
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
          <button type="button" key={label} disabled={!setFilter} aria-pressed={filter === label}
            onClick={() => setFilter(label)}>{label}</button>
        ))}
        <span role="status">{count} {count === 1 ? "project" : "projects"}</span>
      </div>
      {studies.length > 0 && <ShowcaseSection archive items={studies}/>}
      {examples.length > 0 && <WorkGallery key={filter} title={filter === "Concepts" ? "Interface concepts" : "Web projects"} items={examples}/>}
    </>
  );
}
