import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import IconSprite from "@/components/site/IconSprite";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { DesktopQuickActions } from "@/components/site/DesktopQuickActions";
import ShellScript from "@/components/ShellScript";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site-config";
import { coreMeta, coreTitle } from "@/content/seo/core-meta";
import { isIndexable } from "@/lib/seo/indexing";
import { abs } from "@/lib/seo/url";
import { siteWideGraph } from "@/lib/seo/schema";

/* The two fonts used above the fold, preloaded so text does not jump when they arrive. */
const preloadFonts = [
  new URL("@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", import.meta.url),
  new URL("@fontsource/manrope/files/manrope-latin-400-normal.woff2", import.meta.url),
].map(String);

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const defaultTitle = coreTitle("/");
const defaultDescription = coreMeta["/"].description;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s | Dr. Jiten Chowdhry" },
  description: defaultDescription,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: abs("/"),
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: abs("/og/home"),
        width: 1200,
        height: 630,
        alt: "Dr. Jiten Chowdhry, general surgeon in Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [abs("/og/home")],
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  robots: isIndexable
    ? {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      }
    : "noindex,nofollow",
  verification: gscVerification ? { google: gscVerification } : undefined,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0F3B35" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  for (const href of preloadFonts) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body>
        <IconSprite />
        <SiteHeader />
        <main id="top">{children}</main>
        <SiteFooter />
        <DesktopQuickActions />
        <ShellScript />
        <JsonLd graph={siteWideGraph()} />
      </body>
    </html>
  );
}
