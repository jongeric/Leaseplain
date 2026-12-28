// Server-only helper: reads the "N min read" estimate shown on each article so
// blog cards display the same reading time as the article itself.
import fs from "node:fs";
import path from "node:path";

export function readingMinutes(href: string): number | null {
  const file = path.join(process.cwd(), "app", href.replace(/^\//, ""), "page.tsx");
  try {
    const src = fs.readFileSync(file, "utf8");
    const m = src.match(/(\d+)\s*min read/);
    return m ? Number(m[1]) : null;
  } catch {
    return null;
  }
}
