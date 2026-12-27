import { pageMetadata } from "@/data/metadata";
import { Intro, Chapters, ReadNext } from "@/components/sections/Editorial";

export const metadata = pageMetadata("/careers", { title: "Careers", description: "Husnix is an independent studio run by Hussnain Ali in Pakistan. There are no open roles or internships, and the studio is not collecting applications." });

const sections = [
  [
    "Interface design",
    "A scorer might be holding a phone in one hand while watching a match. A useful design review asks whether they can record a delivery quickly and recover from a mistaken tap."
  ],
  [
    "Engineering",
    "A live feed can stop without warning. Part of the work is deciding what the interface can still tell a user when the most recent reading is several minutes old."
  ],
  [
    "Quality assurance",
    "A test should describe the result someone cares about. For a business application, that might mean checking that a returned item appears in stock exactly once."
  ]
];

export default function Page() {
  return (
    <>
      <Intro label="Working at Husnix" title="No current openings">Husnix is an independent studio run by Hussnain Ali in Pakistan. There are no open roles or internships, and the studio is not collecting applications.</Intro>
      <Chapters label="Studio practice" title="What the work involves" items={sections} />
      <ReadNext label="Studio work" href="/studio-work" title="Explore the projects behind the studio" />
    </>
  );
}
