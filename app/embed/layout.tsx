import type { Metadata } from "next";

// Embed widgets are meant to be iframed on partner sites, not indexed as
// standalone pages, so they are marked noindex to avoid competing with the
// canonical tool pages (and to resolve shared-title collisions).
export const metadata: Metadata = {
  title: "LeasePlain Embeddable Tool",
  description: "An embeddable LeasePlain tenant tool.",
  robots: { index: false, follow: false },
};

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
