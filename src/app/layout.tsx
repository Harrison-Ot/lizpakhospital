import type { Metadata } from "next";
import { EB_Garamond, Great_Vibes, Montserrat } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://lizpak.example"),
  title: {
    default: "Lizpak Hospital | Care in Suneka, Kisii County",
    template: "%s | Lizpak Hospital",
  },
  description: "Learn about Lizpak Hospital in Suneka, Kisii County. Explore care information and contact the hospital to confirm current service availability.",
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "Lizpak Hospital",
    title: "Lizpak Hospital | Care in Suneka, Kisii County",
    description: "A welcoming place for individuals and families seeking healthcare in Suneka, Kisii County.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${montserrat.variable} ${garamond.variable} ${greatVibes.variable}`}>
      <body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></body>
    </html>
  );
}
