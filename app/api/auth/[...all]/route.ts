import { createAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { ensureTables } from "@/lib/migrate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function withNoStoreHeaders(res: Response): Response {
  const headers = new Headers(res.headers);
  headers.set("Cache-Control", "private, no-store, no-cache, must-revalidate");
  headers.set("Pragma", "no-cache");
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}

async function getHandler() {
  let d1: unknown = undefined;
  let secret: string | undefined;
  let baseURL: string | undefined;

  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as Record<string, unknown>;
    d1 = env.DB;
    // Cloudflare secrets are not in process.env — read them from ctx.env
    if (typeof env.BETTER_AUTH_SECRET === "string" && env.BETTER_AUTH_SECRET.length > 0) {
      secret = env.BETTER_AUTH_SECRET;
    }
    if (typeof env.BETTER_AUTH_URL === "string" && env.BETTER_AUTH_URL.length > 0) {
      baseURL = env.BETTER_AUTH_URL;
    } else if (typeof env.NEXT_PUBLIC_APP_URL === "string" && env.NEXT_PUBLIC_APP_URL.length > 0) {
      baseURL = env.NEXT_PUBLIC_APP_URL;
    }
    if (d1) {
      await ensureTables(d1);
    } else {
      console.error("[auth] D1 binding not found — falling back to memoryAdapter");
    }
  } catch (e) {
    console.error("[auth] getCloudflareContext failed:", e);
  }

  const { GET, POST } = toNextJsHandler(createAuth(d1, { secret, baseURL }));
  return { GET, POST };
}

export async function GET(req: Request) {
  const { GET } = await getHandler();
  return withNoStoreHeaders(await GET(req));
}

export async function POST(req: Request) {
  try {
    const { POST } = await getHandler();
    return withNoStoreHeaders(await POST(req));
  } catch (e) {
    console.error("[auth] POST handler error:", e);
    return new Response(JSON.stringify({ error: "Auth error" }), {
      status: 500,
      headers: {
        "content-type": "application/json",
        "Cache-Control": "private, no-store, no-cache, must-revalidate",
        "Pragma": "no-cache",
      },
    });
  }
}
