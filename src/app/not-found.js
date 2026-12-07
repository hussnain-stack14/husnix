import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return <section className="hero"><Container className="hero-inner"><p className="eyebrow">404</p><h1>Page not found.</h1><p>The page you requested does not exist or may have moved.</p><div className="btn-row"><Button href="/">Return Home</Button></div></Container></section>;
}
