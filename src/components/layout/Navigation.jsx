import Header from "./Header";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { insights } from "@/data/insights";
import { mainNavigation } from "@/data/navigation";

const productLinks = products.map(p => ({
  label: p.name, sub: p.category, href: "/products/" + p.slug,
  image: p.image || "/products/" + p.screens + "-desktop.jpg"
}));
const serviceLinks = services.map(s => ({
  label: s.shortName, sub: s.capability, href: "/services/" + s.slug
}));
const groups = {
  "/services": ["Business software", "Products & automation", "Infrastructure"].map((heading, i) => ({
    heading, items: serviceLinks.slice(i*2, i*2 + 2)
  })),
  "/products": [
    { heading: "Sports & transit", items: productLinks.slice(0, 2) },
    { heading: "Creative tools", items: productLinks.slice(2) },
    { heading: "Explore", items: [
      { label: "Studio work", sub: "Web projects and design studies", href: "/studio-work" },
      { label: "Discuss a product", sub: "Send a brief to Hussnain", href: "/contact" }
    ]}
  ],
  "/insights": [
    { heading: "Engineering", items: insights.filter(a => ["Build notes", "Software engineering"].includes(a.category)) },
    { heading: "Product decisions", items: insights.filter(a => !["Build notes", "Software engineering"].includes(a.category)) }
  ].map(group => ({
    heading: group.heading,
    items: group.items.map(article => ({ label: article.title, href: "/insights/" + article.slug }))
  }))
};

export default function Navigation() {
  return <Header links={mainNavigation.filter(item => item.href !== "/careers").map(item => ({
    ...item, groups: groups[item.href]
  }))}/>;
}
