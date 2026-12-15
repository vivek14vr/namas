import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Namascray Experience | Experiential nightlife and culture",
  description: "Namascray Experience brings together sound, art, place, and people to create nightlife and cultural experiences that stay with you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
