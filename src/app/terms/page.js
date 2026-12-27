import { pageMetadata } from "@/data/metadata";
import { Intro, Chapters, ReadNext } from "@/components/sections/Editorial";

export const metadata = pageMetadata("/terms", { title: "Terms of Use", description: "Husnix is Hussnain Ali’s independent software studio. This site presents software projects, engineering articles and examples of services you can discuss with the studio." });

const sections = [
  [
    "Reading project studies",
    "The portfolio includes independent products, university work and development projects. Use cases illustrate how a product could be used. They do not represent customer endorsements, usage figures or guaranteed results."
  ],
  [
    "Trying a demo",
    "A demo can change, go offline or contain test data. Use sample information when exploring it. Please avoid disrupting other visitors or attempting to change records that belong to someone else."
  ],
  [
    "Reusing material",
    "You can link to public pages and credit Husnix when discussing the work. Check the licence in each repository before reusing code. Ask the relevant owner before republishing imagery, branding or other assets."
  ],
  [
    "Planning a project",
    "Service descriptions and acceptance tests are examples. An enquiry starts a conversation. Confirm the deliverables, price, schedule, ownership, confidentiality and support arrangements in a separate project agreement before work begins."
  ],
  [
    "Using external services",
    "GitHub repositories, hosted demos and linked websites may have separate terms. Check the destination before signing in, submitting information or relying on a feature for production work."
  ]
];

export default function Page() {
  return (
    <>
      <Intro label="Website information" title="Terms of use">Husnix is Hussnain Ali’s independent software studio. This site presents software projects, engineering articles and examples of services you can discuss with the studio.</Intro>
      <Chapters label="Scope" title="Using the site" items={sections} />
      <ReadNext label="Explore" href="/privacy-policy" title="How the website handles information" />
    </>
  );
}
