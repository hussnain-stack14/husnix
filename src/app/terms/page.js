import Container from "@/components/layout/Container";

export const metadata = { title: "Terms", description: "HUSNIX website terms of use." };

export default function TermsPage() {
  return <section className="section"><Container><p className="eyebrow">Legal · Professional Review Required</p><h1 className="section-title">Terms of Use</h1><p className="section-copy">This editable document outlines the areas that require confirmation by qualified legal counsel before public launch.</p><h2>Website and Content Use</h2><p className="section-copy">Define permitted use, intellectual property ownership, acceptable conduct and restrictions on misuse or unauthorized copying.</p><h2>Services and Enquiries</h2><p className="section-copy">Clarify that website information does not create a contract and that project scope, fees, confidentiality and timelines require separate written agreement.</p><h2>Limitations and Governing Terms</h2><p className="section-copy">Add applicable disclaimers, liability limitations, governing law and dispute provisions based on HUSNIX&apos;s actual jurisdiction and operations.</p></Container></section>;
}
