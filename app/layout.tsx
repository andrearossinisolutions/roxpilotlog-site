import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/config";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "RoxPilotLog", locale: "it_IT", images: ["/logo.png"] },
  title: { default: seo.home.title, template: "%s | RoxPilotLog" },
  description: seo.home.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
