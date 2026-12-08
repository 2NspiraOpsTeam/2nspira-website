import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { publishedStudio } from "@/lib/studio/server";
import { studioNavigation } from "@/lib/studio/model";
import { StudioNavigationProvider } from "@/components/studio/StudioNavigation";
import SiteDimensions from "@/components/SiteDimensions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Analytics from "@/components/Analytics";
import WebsiteChat from "@/components/WebsiteChat";
import MarketingEvents from "@/components/MarketingEvents";
import { serviceNeeds } from "@/lib/serviceNeeds";
import { socialLinks } from "@/lib/socialLinks";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "2Nspira";
const siteDomain = "https://2nspira.com";
const siteDescription =
  "2Nspira builds business websites and custom software, and helps organizations adopt AI responsibly through practical strategy, team training and implementation.";
const socialTitle = "Websites, Custom Software & Organizational AI Enablement | 2Nspira";
const socialImageUrl = `${siteDomain}/images/logo/og-image-v2.png`;
export const metadata: Metadata = {
  title: {
    default: `${siteName} | Websites, Custom Software & AI Enablement`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "AI enablement",
    "AI governance",
    "business website development",
    "custom software development",
    "organizational AI enablement",
    "software integrations",
    "practical AI adoption",
    "human-centered technology",
    "process optimization",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  metadataBase: new URL(siteDomain),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteDomain,
    title: socialTitle,
    description: siteDescription,
    siteName: siteName,
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        alt: "2Nspira",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: siteDescription,
    images: [socialImageUrl],
  },
  icons: {
    icon: [
      { url: "/images/logo/favicon-transparent-16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/logo/favicon-transparent-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo/favicon-transparent-48.png", sizes: "48x48", type: "image/png" },
      { url: "/images/logo/favicon-transparent-64.png", sizes: "64x64", type: "image/png" },
      { url: "/images/logo/favicon-transparent.ico", type: "image/x-icon" },
    ],
    apple: "/images/logo/apple-touch-icon-transparent.png",
  },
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
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fail closed for navigation/discovery without taking unrelated pages offline.
  const studioLinks = studioNavigation(await publishedStudio());
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://2nspira.com/#organization",
        name: "2Nspira",
        url: "https://2nspira.com",
        logo: {
          "@type": "ImageObject",
          url: "https://2nspira.com/images/logo/2nspira-logo.png",
          width: 320,
          height: 132,
        },
        description:
          siteDescription,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "2Nspira core services",
          itemListElement: serviceNeeds.map(service => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.name, description: service.help, url: `https://2nspira.com${service.href}` },
          })),
        },
        email: "hello@2nspira.com",
        telephone: "+1-347-496-6211",
        address: {
          "@type": "PostalAddress",
          streetAddress: "11215 72nd Rd",
          addressLocality: "Forest Hills",
          addressRegion: "NY",
          addressCountry: "US",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "hello@2nspira.com",
          telephone: "+1-347-496-6211",
          contactType: "customer support",
        },
        sameAs: [
          ...socialLinks.map(link => link.href),
          "https://www.instagram.com/2nspira/",
          "https://www.youtube.com/@2Nspira",
          "https://github.com/2NspiraOpsTeam",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://2nspira.com/#website",
        url: "https://2nspira.com",
        name: "2Nspira",
        publisher: { "@id": "https://2nspira.com/#organization" },
      },
    ],
  };
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><Analytics>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <StudioNavigationProvider initial={studioLinks}><Header />
        <MarketingEvents />
        <WebsiteChat />
        <SiteDimensions>{children}</SiteDimensions>
        <Footer />
        </StudioNavigationProvider>
      </Analytics>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </body>
    </html>
  );
}
