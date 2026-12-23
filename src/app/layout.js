import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://husnix.com"),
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
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

