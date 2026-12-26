import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import ReviewedByline from "@/components/ReviewedByline";
import { ChevronRight } from "lucide-react";
import { ANSWERS, getAnswer } from "@/lib/answers";
import { US_ANSWERS } from "@/lib/usAnswers";
import { buildMetadata, metaDescription } from "@/lib/seo";
import ContextCta, { type ContextCtaVariant } from "@/components/ContextCta";
import { glossaryState, linkGlossary } from "@/components/GlossaryText";

export const dynamic = "force-static";

const MONTHS: Record<string, string> = {
  January: "01", February: "02", March: "03", April: "04", May: "05", June: "06",
  July: "07", August: "08", September: "09", October: "10", November: "11", December: "12",
};
function monthYearToIso(label: string): string {
  const m = label.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/);
  return m ? `${m[2]}-${MONTHS[m[1]]}-01` : "2026-08-01";
}


export async function generateStaticParams() {
  return ANSWERS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) return { title: "Question Not Found | LeasePlain" };
  return buildMetadata({
    title: a.seoTitle ?? `${a.question} | LeasePlain`,
    description: metaDescription(a.shortAnswer, 155),
    path: `/answers/${a.slug}`,
    type: "article",
    image: { url: "https://leaseplain.com/og/answers.png", width: 1200, height: 630 },
    keywords: a.keywords,
  });
}

// P5: pick in-content CTAs from the answer's category and province (slug).
type CtaProvince = "ON" | "BC" | "AB" | "QC" | "MB" | "SK" | "NS";
function answerProvince(slug: string): CtaProvince | undefined {
  if (slug.endsWith("-ontario")) return "ON";
  if (slug.endsWith("-bc")) return "BC";
  if (slug.endsWith("-alberta")) return "AB";
  if (slug.endsWith("-quebec")) return "QC";
  if (slug.endsWith("-manitoba")) return "MB";
  if (slug.endsWith("-saskatchewan")) return "SK";
  if (slug.endsWith("-nova-scotia")) return "NS";
  return undefined;
}
function answerCtas(category: string): [ContextCtaVariant, ContextCtaVariant] {
  switch (category) {
    case "Rent": return ["rent-increase", "lease-check"];
    case "Eviction": return ["notice-check", "lawyer"];
    case "Deposits": return ["deposit", "lease-check"];
    default: return ["lease-check", "lease-check"];
  }
}

export default async function AnswerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) notFound();

  const reviewedLabel = a.checked ?? "August 2026";
  const reviewedIso = monthYearToIso(reviewedLabel);
  const editorialAuthor = {
    "@type": "Organization",
    name: "LeasePlain Editorial Team",
    url: "https://leaseplain.com/about",
  };

  // QAPage schema — the format Google and AI answers use for direct Q&A.
  const qaSchema = {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: a.question,
      text: a.question,
      datePublished: reviewedIso,
      dateModified: reviewedIso,
      author: editorialAuthor,
      answerCount: 1,
      acceptedAnswer: {
        "@type": "Answer",
        text: a.shortAnswer,
        dateCreated: reviewedIso,
        dateModified: reviewedIso,
        author: editorialAuthor,
        url: `https://leaseplain.com/answers/${a.slug}`,
      },
    },
  };

  const ctaProvince = answerProvince(a.slug);
  const [ctaFirst, ctaSecond] = answerCtas(a.category);

  const gl = glossaryState(3);

  const sameCat = ANSWERS.filter((o) => o.category === a.category);
  const catIdx = sameCat.findIndex((o) => o.slug === a.slug);
  const others = Array.from(
    { length: Math.min(4, Math.max(0, sameCat.length - 1)) },
    (_, offset) => sameCat[(catIdx + offset + 1) % sameCat.length]
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(qaSchema).replace(/</g, "\\u003c") }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `https://leaseplain.com/answers/${a.slug}`,
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-14 px-4">
            <div className="max-w-3xl mx-auto">
              <BreadcrumbNav
                className="mb-4"
                items={[
                  { label: "Home", href: "/" },
                  { label: "Answers", href: "/answers" },
                  { label: a.category },
                ]}
              />
              <span className="inline-block text-xs font-semibold uppercase tracking-wide text-indigo-600 mb-3">{a.category}</span>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">{a.question}</h1>
            </div>
          </section>

          <section className="py-12 px-4">
            <div className="max-w-3xl mx-auto">
              {/* Featured short answer */}
              <div className="rounded-2xl border-l-4 border-indigo-500 bg-indigo-50/50 p-6 mb-8">
                <p className="text-lg text-slate-800 leading-relaxed speakable-summary font-medium">{a.shortAnswer}</p>
              </div>

              <ContextCta variant={ctaFirst} province={ctaProvince} ctaId="answers_after_answer" className="mb-8" />

              <div className="mb-8">
                <ReviewedByline jurisdiction={US_ANSWERS.some((u) => u.slug === a.slug) ? "state and local landlord-tenant law" : "provincial and territorial residential tenancy law"} updated={reviewedLabel} />
              </div>

              <div className="space-y-4 mb-10">
                {a.blocks.map((b, i) =>
                  b.type === "list" ? (
                    <ul key={i} className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                      {b.items?.map((it, j) => <li key={j}>{linkGlossary(it, gl)}</li>)}
                    </ul>
                  ) : (
                    <p key={i} className="text-slate-700 leading-relaxed">{b.text ? linkGlossary(b.text, gl) : null}</p>
                  )
                )}
              </div>

              {a.rule && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-3">The rule</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">{linkGlossary(a.rule.text, gl)}</p>
                  <p className="text-sm text-slate-500">
                    Official sources:{" "}
                    {a.rule.sources.map((src, i) => (
                      <span key={src.url}>
                        {i > 0 && " · "}
                        <a href={src.url} className="text-blue-600 hover:underline" rel="noopener" target="_blank">{src.label}</a>
                      </span>
                    ))}
                  </p>
                </div>
              )}

              {a.exceptions && a.exceptions.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-3">Exceptions and details</h2>
                  <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
                    {a.exceptions.map((e, i) => <li key={i}>{linkGlossary(e, gl)}</li>)}
                  </ul>
                </div>
              )}

              {a.steps && a.steps.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-3">What to do next</h2>
                  <ol className="list-decimal pl-5 space-y-2 text-slate-700 leading-relaxed">
                    {a.steps.map((st, i) => (
                      <li key={i}>
                        {st.text}
                        {st.href && (
                          <>
                            {" "}
                            <Link href={st.href} className="text-blue-600 hover:underline">{st.linkLabel ?? "Learn more"}</Link>
                          </>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {a.example && (
                <div className="mb-8 rounded-2xl bg-amber-50/60 border border-amber-100 p-6">
                  <h2 className="text-base font-bold text-slate-900 mb-2">Example</h2>
                  <p className="text-slate-700 leading-relaxed">{linkGlossary(a.example, gl)}</p>
                </div>
              )}

              {a.checked && (
                <p className="text-xs text-slate-500 mb-8">
                  Facts on this page were last checked against the official sources above in {a.checked}. General information, not legal advice.
                </p>
              )}

              <ContextCta variant={ctaSecond} province={ctaProvince} ctaId="answers_before_read_more" className="mb-8" />

              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Read more</h2>
                <ul className="flex flex-col gap-2">
                  {a.related.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                        <ChevronRight className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {others.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">More {a.category.toLowerCase()} questions</h2>
                  <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                    {others.map((o) => (
                      <Link key={o.slug} href={`/answers/${o.slug}`} className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-slate-50">
                        <span className="text-slate-800 text-sm font-medium">{o.question}</span>
                        <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 text-center">
                <Link href="/answers" className="text-sm font-semibold text-indigo-600 hover:underline">
                  ← All tenant questions
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
