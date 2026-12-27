import { Intro, ReadNext } from "@/components/sections/Editorial";

export const metadata = { title: "Thank you", robots: { index: false } };

export default function ThankYouPage() {
  return (
    <>
      <Intro label="Project enquiry" title="Thank you">
        Your enquiry was submitted. I’ll review your brief and follow up at the email address you provided. Keep a sample of your current process handy for a follow-up, with any private details removed.
      </Intro>
      <ReadNext label="While you wait" href="/studio-work" title="Explore recent projects" />
    </>
  );
}
