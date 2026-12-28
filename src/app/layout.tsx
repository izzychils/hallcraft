import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Hallcraft: AI-powered event space design, planned to the centimetre",
  description:
    "Design event spaces before they exist. Hallcraft uses AI to turn your brief into an editable 2D floor plan, seats your guests, and checks the room before the first crate arrives.",
  icons: {
    icon: "/hallcraft-logo.png",
    apple: "/hallcraft-logo.png",
  },
  keywords: [
    "AI event floor plan software",
    "AI-powered event space design",
    "seating plan tool",
    "venue layout planner",
    "wedding floor plan",
    "event planning software",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "Design software",
  authors: [{ name: "Hallcraft" }],
  creator: "Hallcraft",
  publisher: "Hallcraft",
  applicationName: "Hallcraft",
  openGraph: {
    title: "Hallcraft: AI-powered event space design, planned to the centimetre",
    description:
      "Design event spaces before they exist. Hallcraft uses AI to turn a brief into an editable 2D floor plan, seats your guests, and checks the room before the first crate arrives.",
    url: site.url,
    siteName: "Hallcraft",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hallcraft: AI-powered event space design, planned to the centimetre",
    description:
      "AI generates floor plans from your brief, seats the guests, checks spacing and shares an exact plan with the venue and the team.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: "Hallcraft",
      url: site.url,
      logo: `${site.url}/hallcraft-logo.png`,
      email: "hello@hallcraft.online",
      description:
        "Hallcraft is a floor plan studio for events: draw the room, seat the guests, check the spacing and share an exact plan.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressCountry: "NG",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: "Hallcraft",
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      name: "Hallcraft",
      applicationCategory: "DesignApplication",
      applicationSubCategory: "Event floor plan software",
      operatingSystem: "Web browser",
      url: site.url,
      description:
        "An editable 2D floor plan studio for events: tables, seating, spacing checks, templates and plan exports for venues and teams.",
      featureList: [
        "2D floor plan editor",
        "Layout drafts from a written brief",
        "Seat counts per table",
        "Spacing and capacity checks",
        "Event templates",
        "PNG, PDF and plan data exports",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
