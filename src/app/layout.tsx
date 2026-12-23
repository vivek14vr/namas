import Link from "next/link";
import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { SiteMotion } from "./HomeMotion";
import NamascrayLogo from "@/components/brand/NamascrayLogo";
import "./globals.css";
import "./home.css";

export const metadata: Metadata = {
  title: "Namascray Experience | Experiential nightlife and culture",
  description: "Electronic music, live art and open-air nights on the shores of Goa. Explore the artists, sound and production behind Namas’Cray.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteMotion>
          {children}
          <footer className="site-footer">
            <Link className="hero__brand" href="/" aria-label="Back to Namascray home">
              <NamascrayLogo />
            </Link>
            <span>Namas’Cray Experience</span>
            <div className="site-footer__links">
              <a href="#top">Back to top ↑</a>
              <a href="https://www.instagram.com/namascrayexperience/" target="_blank" rel="noreferrer">Instagram ↗</a>
            </div>
          </footer>
        </SiteMotion>
      </body>
    </html>
  );
}
