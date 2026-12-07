import type { Metadata } from "next";
import {
  Inter,
  Cormorant_Garamond,
  Great_Vibes,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SOCIAL_LINKS } from "@/data/social";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-calligraphy",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Shivrajsinh Maharaul — Backend Engineer | Go | C++ | Computer Science",
    template: "%s | Shivrajsinh Maharaul",
  },
  description:
    "Developer portfolio of Shivrajsinh Maharaul — Computer Science student focused on Go backend engineering, REST API architecture, PostgreSQL systems, and authentication.",
  keywords: [
    "Shivrajsinh Maharaul",
    "Backend Engineer",
    "Go",
    "Golang",
    "C++",
    "Computer Science",
    "PostgreSQL",
    "Fiber",
    "SpendGrid",
    "Lattice",
  ],
  metadataBase: new URL(SOCIAL_LINKS.portfolio),
  alternates: {
    canonical: "/",
  },
  applicationName: "Shivrajsinh Maharaul Portfolio",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SOCIAL_LINKS.portfolio,
    title: "Shivrajsinh Maharaul — Backend Engineer | Go | C++ | Computer Science",
    description:
      "Backend engineering portfolio featuring SpendGrid, Lattice, and architectural case studies.",
    siteName: "Shivrajsinh Maharaul",
    images: [
      {
        url: "/profile.jpeg",
        width: 1200,
        height: 630,
        alt: "Shivrajsinh Maharaul — Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivrajsinh Maharaul — Backend Engineer | Go | C++ | Computer Science",
    description:
      "Backend systems, PostgreSQL data models, and Go REST API architecture.",
    images: ["/profile.jpeg"],
  },
  icons: {
    icon: "/profile.jpeg",
    shortcut: "/profile.jpeg",
    apple: "/profile.jpeg",
  },
  verification: {
    google: "vIecXgZBxrLoQM0nJpiOvJPl7fgnjUs3Vt0xEuWzRIE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shivrajsinh Maharaul",
    url: SOCIAL_LINKS.portfolio,
    image: `${SOCIAL_LINKS.portfolio}profile.jpeg`,
    jobTitle: "Backend Engineer | Go | C++ | Computer Science",
    email: SOCIAL_LINKS.mailto,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Go",
      "C++",
      "REST API Design",
      "PostgreSQL",
      "Application Architecture",
      "Authentication and Authorization",
      "Redis",
    ],
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
  };

  return (
    <html
      lang="en"
      className={cn(
        "dark h-full",
        inter.variable,
        cormorantGaramond.variable,
        greatVibes.variable,
        jetbrainsMono.variable
      )}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-background focus:px-4 focus:py-2 focus:rounded-md focus:text-xs focus:font-mono"
        >
          Skip to content
        </a>
        <script
          key="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
