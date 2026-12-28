import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import RelatedLinks from "@/components/RelatedLinks";
import { AlertTriangle, CheckCircle, TrendingDown } from "lucide-react";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { GLOSSARY_DATA, GLOSSARY_MENTIONS } from "@/lib/glossary";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { ANSWERS } from "@/lib/answers";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";


function getRiskBadge(riskLevel: "high" | "medium" | "low") {
  if (riskLevel === "high") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border bg-red-100 text-red-700 border-red-200">
        <AlertTriangle className="w-3.5 h-3.5" /> High Risk
      </span>
    );
  }
  if (riskLevel === "medium") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border bg-amber-100 text-amber-700 border-amber-200">
        <TrendingDown className="w-3.5 h-3.5" /> Medium Risk
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border bg-green-100 text-green-700 border-green-200">
      <CheckCircle className="w-3.5 h-3.5" /> Low Risk
    </span>
  );
}

export async function generateStaticParams() {
  return Object.keys(GLOSSARY_DATA).map((slug) => ({ term: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ term: string }>;
}): Promise<Metadata> {
  const { term } = await params;
  const entry = GLOSSARY_DATA[term];
  if (!entry) return { title: "Term Not Found | LeasePlain" };
  return buildMetadata({
    title: entry.seoTitle ?? `${entry.term} | Lease Glossary | LeasePlain`,
    description: entry.definition.length <= 100
      ? `${entry.definition} Plain-English explanation and what it means for you as a tenant.`
      : metaDescription(entry.definition),
    path: `/glossary/${entry.slug}`,
  });
}

export default async function GlossaryTermPage({
  params,
}: {
  params: Promise<{ term: string }>;
}) {
  const { term } = await params;
  const entry = GLOSSARY_DATA[term];

  if (!entry) {
    notFound();
  }

  // SEO plan P13: three related guides that actually discuss this term.
  const phrases = [entry.term.toLowerCase(), ...(GLOSSARY_MENTIONS[term] ?? [])];
  const hits = (t: string) => phrases.some((ph) => t.toLowerCase().includes(ph));
  const relatedGuides = [
    ...BLOG_POSTS.filter((b) => hits(b.title)).map((b) => ({ label: b.title, href: b.href })),
    ...ANSWERS.filter((a) => hits(a.question)).map((a) => ({ label: a.question, href: `/answers/${a.slug}` })),
    ...BLOG_POSTS.filter((b) => !hits(b.title) && hits(b.excerpt)).map((b) => ({ label: b.title, href: b.href })),
    ...ANSWERS.filter((a) => !hits(a.question) && hits(a.shortAnswer)).map((a) => ({ label: a.question, href: `/answers/${a.slug}` })),
  ]
    .filter((g, i, arr) => arr.findIndex((x) => x.href === g.href) === i)
    .slice(0, 3);

  const relatedGlossary = entry.relatedTerms.map((slug) => ({
    label: GLOSSARY_DATA[slug]?.term ?? slug,
    href: `/glossary/${slug}`,
  }));

  const definedTermSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `https://leaseplain.com/glossary/${entry.slug}`,
    url: `https://leaseplain.com/glossary/${entry.slug}`,
    name: entry.term,
    description: entry.definition,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "LeasePlain Lease Glossary",
      url: "https://leaseplain.com/glossary",
    },
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema).replace(/</g, "\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `https://leaseplain.com/glossary/${entry.slug}`,
            "speakable": {
              "@type": "SpeakableSpecification",
              "cssSelector": ["h1", ".speakable-summary"]
            }
          }).replace(/</g, "\u003c")
        }}
      />
    <div className="flex flex-col min-h-full">
      <Navbar />

      <main id="main-content">
        {/* Hero */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <BreadcrumbNav
              items={[
                { label: "Home", href: "/" },
                { label: "Glossary", href: "/glossary" },
                { label: entry.term },
              ]}
              className="text-indigo-300 mb-6 [&_a]:text-indigo-300 [&_a:hover]:text-white [&_span.text-slate-900]:text-white"
            />
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <h1 className="text-4xl font-bold">{entry.term}</h1>
              {getRiskBadge(entry.riskLevel)}
            </div>
            <p className="text-xl text-slate-300 max-w-2xl speakable-summary">{entry.definition}</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
          {/* Plain English */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">In Plain English</h2>
            <p className="text-slate-600 leading-relaxed">{entry.plainEnglish}</p>
          </section>

          {/* Why It Matters */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Why It Matters for Tenants</h2>
            <p className="text-slate-600 leading-relaxed">{entry.whyItMatters}</p>
          </section>

          {/* Risk Level */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Risk Level</h2>
            <div className="flex items-start gap-4">
              <div>{getRiskBadge(entry.riskLevel)}</div>
              <p className="text-sm text-slate-600 leading-relaxed">{entry.riskExplanation}</p>
            </div>
          </section>

          {/* Example Clause */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Example Clause</h2>
            <blockquote className="bg-slate-50 border-l-4 border-indigo-400 rounded-r-xl p-5 text-sm text-slate-700 leading-relaxed font-mono">
              {entry.exampleClause}
            </blockquote>
            <p className="text-xs text-slate-500 mt-3">
              This is a representative example for educational purposes. Actual lease language varies.
            </p>
          </section>

          {/* Common Mistakes */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Common Mistakes Tenants Make</h2>
            <ul className="space-y-3">
              {entry.commonMistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                  <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  {mistake}
                </li>
              ))}
            </ul>
          </section>

          {/* Province/State Considerations */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Provincial and State Variations
            </h2>
            <p className="text-slate-600 leading-relaxed">{entry.provinceConsiderations}</p>
          </section>

          {/* FAQ */}
          <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions about {entry.term}
            </h2>
            <FAQAccordion items={entry.faqs} />
          </section>

          {/* Related Links */}
          <RelatedLinks
            glossary={relatedGlossary}
            clauses={entry.relatedClauses}
            rights={relatedGuides}
            resources={[
              { label: "How LeasePlain Works", href: "/how-it-works" },
              { label: "Lease Red Flags to Watch For", href: "/resources/lease-red-flags" },
            ]}
          />
        </div>
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian and U.S. residential tenancy terminology" />
        </div>
      </main>

      <CTASection
        heading={`Does your lease have a ${entry.term.toLowerCase()} clause?`}
        subheading="Upload your lease and LeasePlain will identify this clause, explain it in plain English, and flag any issues."
        variant="dark"
      />

      <Footer />
    </div>
    </>
  );
}
