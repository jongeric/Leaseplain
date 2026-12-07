import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Edge country block to cut bot/abuse traffic. LeasePlain serves Canadian and
// US residential-tenancy content only, so legitimate traffic from these
// countries is effectively zero. Cloudflare sets the `cf-ipcountry` request
// header (ISO-3166 alpha-2) on every request reaching the Worker.
//
// This is a defense-in-depth backstop that lives in the repo. The primary
// control should be a Cloudflare WAF rule / Bot Fight Mode at the edge, which
// blocks before the Worker is invoked.
const BLOCKED_COUNTRIES = new Set<string>(["CN"]); // add "HK", "RU" etc. if abuse continues

export function proxy(request: NextRequest) {
  const country = request.headers.get("cf-ipcountry")?.toUpperCase() ?? "";

  if (BLOCKED_COUNTRIES.has(country)) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  return NextResponse.next();
}

// Run on page/content routes only. Exclude Next internals, API/dashboard
// (already private), static asset extensions, and the crawler-facing files
// (sitemap, robots, llms) so search engines are never affected.
export const config = {
  matcher: [
    "/((?!_next/|api/|favicon.ico|sitemap.xml|robots.txt|llms.txt|llms-full.txt|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp|txt|xml|json|js|css|woff2?|ttf)$).*)",
  ],
};
