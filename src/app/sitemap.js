import { services } from "@/data/services";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { insights } from "@/data/insights";
import { careers } from "@/data/careers";

export default function sitemap() {
  const baseUrl = "https://husnix.com";
  const lastModified = new Date("2026-12-07");
  const baseRoutes = ["", "/services", "/products", "/studio-work", "/about", "/insights", "/careers", "/contact", "/privacy-policy", "/terms"];
  const entries = baseRoutes.map((route) => ({ url: `${baseUrl}${route}`, lastModified, changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
  const details = [
    ...services.map((item) => `/services/${item.slug}`),
    ...products.map((item) => `/products/${item.slug}`),
    ...projects.map((item) => `/studio-work/${item.slug}`),
    ...insights.map((item) => `/insights/${item.slug}`),
    ...careers.map((item) => `/careers/${item.slug}`),
  ].map((route) => ({ url: `${baseUrl}${route}`, lastModified, changeFrequency: "monthly", priority: 0.6 }));
  return [...entries, ...details];
}
