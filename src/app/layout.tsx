import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/geist/wght.css";
import "./globals.css";
import "./motion.css";
import "./home-layout.css";
import "./site-chrome.css";
import { profile } from "@/content/portfolio";
import { siteUrl } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";

const description = "Muhammad Abdullah Adnan is a Software Engineering student at FAST-NUCES Islamabad working on backend, full-stack, and algorithm-driven software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: { default: profile.name + " · Software Engineering", template: "%s · Abdullah Adnan" },
  description,
  authors: [{ name: profile.name }],
  openGraph: { siteName: profile.name, type: "website", locale: "en_PK", description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
