import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import OrganizationSchema from "@/components/OrganizationSchema";
import DeferredGtm from "@/components/DeferredGtm";
import { DEFAULT_OG_IMAGE, TWITTER_SITE } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Fraunces — the characterful serif display face. Display-only, so we ship just
// the heading weights (600/700) and let text render immediately (swap).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

// Set the theme class before first paint to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

// Create the dataLayer and queue the standard GTM start event immediately, so
// early dataLayer pushes are never lost. gtm.js itself loads from DeferredGtm.
const gtmInit = `window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`;

const smbBannerInit = "(function(){try{if(localStorage.getItem('leaseplain-smb-banner-dismissed')==='1')document.documentElement.classList.add('smb-banner-dismissed');}catch(e){}})();";

export const viewport: Viewport = {
  themeColor: "#3e4f63",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://leaseplain.com"),
  title: "LeasePlain – Understand Your Lease in Plain English",
  description:
    "Upload your residential lease and get a clear, plain-English breakdown of what you're signing. Not legal advice.",
  keywords: ["lease analysis", "rental agreement", "tenant rights", "lease review"],
  alternates: {
    types: { "application/rss+xml": "https://leaseplain.com/feed.xml" },
  },
  openGraph: {
    siteName: "LeasePlain",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    ...(TWITTER_SITE ? { site: TWITTER_SITE } : {}),
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: smbBannerInit }} />
        {/* GTM: dataLayer + start event are set up here; gtm.js itself is loaded later by <DeferredGtm /> */}
        <script dangerouslySetInnerHTML={{ __html: gtmInit }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-accent-fg focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WMMH9S7S"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <OrganizationSchema />
        <DeferredGtm />
        {children}
      </body>
    </html>
  );
}
