import { Intro, Chapters, ReadNext } from "@/components/sections/Editorial";

export const metadata = { title: "Privacy Policy", description: "This page describes how the Husnix website handles a visit, a project brief and an enquiry. Individual products and external sites have their own data practices." };

const sections = [
  [
    "Viewing pages",
    "Your browser requests pages and images from the site host. The host receives connection details such as your IP address and the requested address. The interactive artwork uses pointer coordinates in your browser to draw each frame. Its animation code does not transmit those coordinates."
  ],
  [
    "Preparing a brief",
    "Downloading the blank project brief requests a text file. Changes you make to the downloaded copy stay in the file you edit. The website does not upload your completed document."
  ],
  [
    "Sending an enquiry",
    "When online submissions are enabled, the form asks for your name, email, project type and description. You can include a company, budget and timeline. The site sends these fields to the configured enquiry service so the studio can assess the request and respond. Leave out passwords, payment details and private customer records."
  ],
  [
    "Storage and follow-up",
    "The website’s enquiry route forwards the submission without saving it to a local database. Hosting logs and the receiving service may retain information separately. If you need to correct a submitted brief, identify it by date and use the existing correspondence when available."
  ],
  [
    "Following links",
    "Opening a repository, demo or personal portfolio sends a request to that destination. Check its privacy information before sharing details or creating an account."
  ]
];

export default function Page() {
  return (
    <>
      <Intro label="Website information" title="Privacy policy">This page describes how the Husnix website handles a visit, a project brief and an enquiry. Individual products and external sites have their own data practices.</Intro>
      <Chapters label="Data flow" title="What leaves your browser" items={sections} />
      <ReadNext label="Explore" href="/contact" title="Review the project enquiry options" />
    </>
  );
}
