import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronRight } from "lucide-react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import BlogIndex from "@/components/BlogIndex";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { readingMinutes } from "@/lib/blogReadingTime";
import { ArrowRight, Scale, FileSearch } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Tenant Rights Blog | Canadian Rental Law Updates | LeasePlain",
  description: "Guides, updates, and plain-English explanations of Canadian rental law — rent increase rules, eviction notices, tenant rights by province, and more.",
  path: "/blog",
  image: "/blog/opengraph-image.png",
});

// Newest first (stable for posts sharing a date), with each article's reading time.
const posts = BLOG_POSTS.map((post, i) => ({ ...post, i, minutes: readingMinutes(post.href) }))
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.i - b.i)
  .map(({ i, ...post }) => {
    void i;
    return post;
  });

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Tenant Rights Blog — LeasePlain",
  "url": "https://leaseplain.com/blog",
  "itemListElement": posts.map((post, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": post.title,
    "url": `https://leaseplain.com${post.href}`,
    "description": post.excerpt,
  })),
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "<") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog",
            "speakable": {
              "@type": "SpeakableSpecification",
              "cssSelector": ["h1", ".speakable-summary"]
            }
          }).replace(/</g, "\u003c")
        }}
      />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
      ]} />
      <Navbar />

      <main id="main-content">
        <section className="bg-surface-2 border-b border-line py-10 sm:py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-brand mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>Blog</span>
            </nav>
            <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-5 leading-tight">
              Tenant Rights Blog
            </h1>
            <p className="text-lg text-muted max-w-2xl leading-relaxed speakable-summary">
              Plain-English guides, law updates, and practical advice for renters in Canada and
              the United States — covering rent increases, eviction rules, deposits, lease
              clauses, and when to get legal help.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto">
            <BlogIndex posts={posts} />
          </div>
        </section>

        <section aria-labelledby="blog-cta-heading" className="px-4 pb-16">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5">
            <div className="rounded-3xl border border-line bg-card p-7 sm:p-8 flex flex-col">
              <span className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-accent-soft mb-4">
                <FileSearch className="w-5 h-5 text-ink" aria-hidden="true" />
              </span>
              <h2 id="blog-cta-heading" className="text-xl font-bold text-ink mb-2">Renting or about to sign a lease?</h2>
              <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                Upload your lease for a free plain-English review that flags clauses worth a closer look,
                or use our calculators and checkers for rent increases, deposits, and notice periods.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/upload" className="inline-flex items-center gap-2 rounded-xl bg-brand text-brand-fg px-4 py-2.5 text-sm font-semibold hover:bg-brand-hover transition-colors">
                  Free lease check <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link href="/tools" className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent transition-colors">
                  Browse renter tools
                </Link>
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-card p-7 sm:p-8 flex flex-col">
              <span className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-accent-soft mb-4">
                <Scale className="w-5 h-5 text-ink" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold text-ink mb-2">Need legal help, or are you a lawyer?</h2>
              <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                Renters can find tenant lawyers and paralegals in Canada. Lawyers and attorneys can list
                their practice so renters with a dispute can find them.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/tenant-lawyer" className="inline-flex items-center gap-2 rounded-xl bg-brand text-brand-fg px-4 py-2.5 text-sm font-semibold hover:bg-brand-hover transition-colors">
                  Find a tenant lawyer <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link href="/for-lawyers" className="inline-flex items-center rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent transition-colors">
                  For lawyers (Canada)
                </Link>
                <Link href="/for-attorneys" className="inline-flex items-center rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent transition-colors">
                  For attorneys (U.S.)
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
    </>
  );
}
