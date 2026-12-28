import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Initialize Cloudflare bindings (D1, R2, KV) in local dev via `next dev`
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}

const nextConfig: NextConfig = {
  // 301s for old/removed URLs that Google still has indexed (from GSC 404 report).
  // Recovers link equity and clears the "Not found (404)" coverage errors.
  async redirects() {
    const toProvinceHub = (slug: string) => ({
      source: `/tenant-rights/${slug}`,
      destination: `/canada/${slug}`,
      permanent: true,
    });
    const cityToProvince = (province: string, city: string) => ({
      source: `/canada/${province}/${city}`,
      destination: `/canada/${province}`,
      permanent: true,
    });
    return [
      { source: "/how-to-read-a-lease", destination: "/resources/how-to-read-a-lease", permanent: true },
      // G07: duplicate URLs indexed over canonicals
      { source: "/how-leaseplain-works", destination: "/how-it-works", statusCode: 301 },
      { source: "/legal-disclaimer", destination: "/disclaimer", statusCode: 301 },
      // tenant-rights/<province> pages were never built; content lives at /canada/<province>
      toProvinceHub("manitoba"),
      toProvinceHub("nova-scotia"),
      toProvinceHub("saskatchewan"),
      toProvinceHub("new-brunswick"),
      toProvinceHub("newfoundland-and-labrador"),
      // province city pages that don't exist -> their province hub
      cityToProvince("manitoba", "winnipeg"),
      cityToProvince("new-brunswick", "fredericton"),
      cityToProvince("new-brunswick", "moncton"),
      cityToProvince("new-brunswick", "saint-john"),
      cityToProvince("nova-scotia", "halifax"),
      cityToProvince("saskatchewan", "regina"),
      // SEO plan P7: AI lease review cluster consolidated onto /lease-analyzer
      { source: "/resources/ai-lease-review", destination: "/lease-analyzer", statusCode: 301 },
      { source: "/resources/what-is-ai-lease-analyzer", destination: "/lease-analyzer", statusCode: 301 },
      // Batch 4 merges: weaker duplicates folded into the stronger page
      { source: "/resources/can-ai-explain-a-lease", destination: "/resources/is-ai-lease-review-accurate", statusCode: 301 },
      { source: "/blog/subletting-without-permission-canada", destination: "/blog/subletting-assignment-ontario", statusCode: 301 },
      // SEO plan P8: breaking-a-lease and repairs clusters de-duplicated
      { source: "/blog/how-to-break-a-lease-ontario", destination: "/tenant-rights/breaking-a-lease", statusCode: 301 },
      { source: "/answers/can-i-withhold-rent-if-my-landlord-wont-repair-ontario", destination: "/blog/withholding-rent-repairs-ontario#can-i-withhold-rent", statusCode: 301 },
      { source: "/answers/can-my-landlord-charge-me-for-repairs-ontario", destination: "/blog/tenant-maintenance-duties-ontario#can-landlord-charge-for-repairs", statusCode: 301 },
      { source: "/answers/whats-the-penalty-for-breaking-a-lease-canada", destination: "/breaking-a-lease-canada#lease-break-penalty", statusCode: 301 },
      // SEO plan P13: thin resource sub-hubs merged into /resources
      { source: "/resources/lease-basics", destination: "/resources#lease-basics", statusCode: 301 },
      { source: "/resources/tenant-guides", destination: "/resources#tenant-guides", statusCode: 301 },
      { source: "/tenant-guides", destination: "/resources#tenant-guides", statusCode: 301 },
      // Convenience route for users navigating directly to /signup
      { source: "/signup", destination: "/login?mode=signup", permanent: false },
    ];
  },
  // Required for Cloudflare Pages deployment via OpenNext
  async headers() {
    const noStorePrivate = [
      {
        key: "Cache-Control",
        value: "private, no-store, no-cache, must-revalidate",
      },
      {
        key: "Pragma",
        value: "no-cache",
      },
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow",
      },
    ];
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=604800, stale-while-revalidate=86400",
          },
          {
            key: "X-Robots-Tag",
            value: "index, follow",
          },
        ],
      },
      // Never cache auth/API endpoints or private user pages in browser or CDN caches
      { source: "/api/:path*", headers: noStorePrivate },
      { source: "/dashboard", headers: noStorePrivate },
      { source: "/dashboard/:path*", headers: noStorePrivate },
      { source: "/analysis/:path*", headers: noStorePrivate },
      // G08: keep /login out of search indexes
      {
        source: "/login",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      },
    ];
  },
};

export default nextConfig;
