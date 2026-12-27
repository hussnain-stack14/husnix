import { services } from "@/data/services";
import { products } from "@/data/products";
import { insights } from "@/data/insights";
import { careers } from "@/data/careers";

export default function sitemap() {
  const baseUrl = "https://husnix.netlify.app";
  const baseRoutes = ["", "/services", "/products", "/studio-work", "/studio-work/almadina-tarpal-house", "/about", "/insights", "/careers", "/contact", "/privacy-policy", "/terms"];
  const entries = baseRoutes.map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
  const details = [
    ...services.map((item) => `/services/${item.slug}`),
    ...products.map((item) => `/products/${item.slug}`),
    ...insights.map((item) => `/insights/${item.slug}`),
    ...careers.map((item) => `/careers/${item.slug}`),
  ].map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: "monthly", priority: 0.6 }));
  return [...entries, ...details];
}
