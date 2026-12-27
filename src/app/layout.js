import "./globals.css";
import "@/components/layout/navigation.css";
import { company } from "@/data/company";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://husnix.netlify.app"),
  title: { default: "HUSNIX — Independent Software Studio", template: "%s | HUSNIX" },
  description: "HUSNIX builds software products and custom technology solutions.",
  openGraph: {
    title: "HUSNIX — Independent Software Studio",
    description: "Web applications and business software by Hussnain Ali.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
        <a className="whatsapp-float" href={company.whatsapp} aria-label="Chat with Hussnain on WhatsApp" title="Chat on WhatsApp">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 17.3a10 10 0 1 1 3 3L2 22Z" fill="none" stroke="currentColor" strokeWidth="1.7"/>
            <path fill="currentColor" d="M8 6.5c-.6 0-1.6 1.2-1.6 2.6 0 3.3 5.3 8.4 8.8 8.4 1.6 0 2.6-1.1 2.6-2.4 0-.4-2.7-1.8-3.1-1.6l-1.2 1.4c-1.6-.6-3.3-2.1-4-3.7l1-1.3c.2-.4-1-3.4-1.4-3.4Z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
