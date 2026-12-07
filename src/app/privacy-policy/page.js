import Container from "@/components/layout/Container";

export const metadata = { title: "Privacy Policy", description: "HUSNIX privacy policy information." };

export default function PrivacyPolicyPage() {
  return <section className="section"><Container><p className="eyebrow">Legal · Professional Review Required</p><h1 className="section-title">Privacy Policy</h1><p className="section-copy">This editable document describes the categories of data and choices that must be confirmed before public launch. It is not legal advice or a completed company policy.</p><h2>Information Collected</h2><p className="section-copy">Confirm which information is collected through the contact form, analytics, cookies and hosting providers. Limit collection to information that supports the stated purpose.</p><h2>Use, Storage and Retention</h2><p className="section-copy">Define the lawful purpose, storage location, retention period, access controls and deletion process for inquiry and website data.</p><h2>Third Parties and User Rights</h2><p className="section-copy">Document any form provider, analytics service or infrastructure provider. Confirm applicable rights for access, correction, deletion and objection.</p><h2>Contact</h2><p className="section-copy">Add only verified company contact and privacy-request details. Obtain professional review before publication.</p></Container></section>;
}
