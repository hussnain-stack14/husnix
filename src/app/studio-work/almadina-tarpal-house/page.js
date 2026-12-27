import CaseStudy from "@/components/sections/CaseStudy";
import { ReadNext } from "@/components/sections/Editorial";
import { pageMetadata } from "@/data/metadata";
import { almadina } from "@/data/work";

export const metadata = pageMetadata("/studio-work/" + almadina.slug, {
  title: almadina.name,
  description: almadina.summary,
});

export default function StorefrontProject() {
  return (
    <CaseStudy product={almadina} studio>
      <ReadNext label="Studio work" href="/studio-work" title="Explore more projects" />
    </CaseStudy>
  );
}
