import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { REVIEWERS } from "@/lib/reviewers";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

// SEO plan P16: lists licensed reviewers. With no confirmed reviewer this route
// 404s (and is left out of the sitemap) instead of showing an empty or invented page.
export const metadata: Metadata = buildMetadata({
  title: "Legal Reviewers | LeasePlain",
  description: "The licensed professionals who review LeasePlain's tenant-law guides, with their credentials and licence details.",
  path: "/about/reviewers",
});

export default function ReviewersPage() {
  if (REVIEWERS.length === 0) notFound();
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Legal Reviewers</h1>
        <p className="text-slate-600 mb-8">
          These licensed professionals review LeasePlain guides for their jurisdictions. A page names its
          reviewer only after that reviewer has checked it.
        </p>
        <ul className="space-y-6">
          {REVIEWERS.map((r) => (
            <li key={r.id} className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900">{r.name}</h2>
              <p className="text-sm text-slate-600 mb-2">
                {r.credential} · {r.licenceBody} licence {r.licenceNumber} ·{" "}
                <a href={r.licenceDirectoryUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  Verify in the public directory
                </a>
              </p>
              <p className="text-slate-700 leading-relaxed">{r.bio}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
