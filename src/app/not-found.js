import { Intro, ReadNext } from "@/components/sections/Editorial";

export default function NotFound() {
  return (
    <>
      <Intro label="404" title="Page unavailable">
        This address may be out of date. The studio index lists current projects, live demos and public repositories.
      </Intro>
      <ReadNext label="Studio work" href="/studio-work" title="Find a project" />
      <ReadNext label="Home" href="/" title="Return to Husnix" />
    </>
  );
}
