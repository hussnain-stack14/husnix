import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export const metadata = { title: "Thank You", description: "Thank you for contacting HUSNIX." };

export default function ThankYouPage() {
  return <section className="hero"><Container className="hero-inner"><p className="eyebrow">Message received</p><h1>Thank you.</h1><p>The HUSNIX team is ready to review your inquiry.</p><div className="btn-row"><Button href="/">Return Home</Button></div></Container></section>;
}
