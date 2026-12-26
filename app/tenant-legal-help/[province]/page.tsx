import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import { ChevronRight, Scale, Phone, Info } from "lucide-react";
import { DIRECTORY_CITIES, HELP_OPTIONS_BY_PROVINCE, PROVINCE_META } from "@/lib/legalHelp";
import { TRIBUNAL_INFO, PROVINCE_HUB } from "@/lib/lawyerCities";
import { PROVINCE_SLUG, provinceFaqs, provinceFromSlug } from "@/lib/provinceHelp";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return Object.values(PROVINCE_SLUG).map((province) => ({ province }));
}

export async function generateMetadata({ params }: { params: Promise<{ province: string }> }): Promise<Metadata> {
  const { province } = await params;
  const code = provinceFromSlug(province);
  if (!code) return { title: "Province Not Found | LeasePlain" };
  const p = PROVINCE_META[code];
  return buildMetadata({
    title: `Tenant Legal Help in ${p.name}: Free Clinics, Advocates & Lawyers | LeasePlain`,
    description: `How to get tenant legal help in ${p.name}: the free and low-cost options, where tenancy disputes are filed (${p.tribunal}), and the cities we cover.`,
    path: `/tenant-legal-help/${province}`,
    image: { url: "https://leaseplain.com/og/tenant-lawyer.png", width: 1200, height: 630 },
  });
}

export default async function ProvinceLegalHelpPage({ params }: { params: Promise<{ province: string }> }) {
  const { province } = await params;
  const code = provinceFromSlug(province);
  if (!code) notFound();
  const p = PROVINCE_META[code];
  const options = HELP_OPTIONS_BY_PROVINCE[code];
  const tribunal = TRIBUNAL_INFO[code];
  const cities = DIRECTORY_CITIES.filter((c) => c.province === code);
  const faqs = provinceFaqs(code);

  return (
    <>
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav
                className="mb-4"
                items={[
                  { label: "Home", href: "/" },
                  { label: "Find a Tenant Lawyer", href: "/tenant-lawyer" },
                  { label: p.name },
                ]}
              />
              <div className="flex items-center gap-3 mb-4">
                <Scale className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">Tenant Legal Help in {p.name}</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                {p.systemNote} Work down the list below, starting with the free options.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Ways to get tenant legal help in {p.name}</h2>
                  <div className="space-y-4">
                    {options.map((opt, i) => (
                      <div key={opt.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-start gap-4">
                          <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-700 font-bold flex items-center justify-center flex-shrink-0">
                            {i + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                              <h3 className="text-lg font-bold text-slate-900">{opt.title}</h3>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{opt.cost}</span>
                            </div>
                            <p className="text-sm font-medium text-indigo-700 mb-2">{opt.who}</p>
                            <p className="text-slate-700 text-sm leading-relaxed">{opt.detail}</p>
                            {opt.contact && (
                              <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                                <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                                {opt.contact}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-start gap-3 rounded-xl bg-blue-50 border border-blue-100 p-4">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm text-blue-900">
                      LeasePlain is not a law firm and does not provide legal advice. If you&apos;ve received a
                      notice with a deadline, act quickly — free services are often time-sensitive.
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Where {p.name} tenants file a dispute</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Tenancy disputes in {p.name} go to the <strong>{tribunal.name}</strong>.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 mb-3">
                    {tribunal.contact.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <p className="text-slate-700 leading-relaxed text-sm"><strong>Filing fee:</strong> {tribunal.fee}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    Source:{" "}
                    <a href={tribunal.sourceHref} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{tribunal.sourceLabel}</a>
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Know your rights before you call</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    The stronger your understanding of your own case, the more you get out of any
                    consultation, free or paid. These plain-English guides cover the most common
                    {" "}{p.name} tenant issues:
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {p.guides.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                          <ChevronRight className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqs} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Tenant help by city in {p.name}</h3>
                  <ul className="flex flex-col gap-2">
                    {cities.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/tenant-lawyer/${c.slug}`} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                          <ChevronRight className="w-3 h-3" aria-hidden="true" />
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-500 mt-4">
                    More on {p.name}:{" "}
                    <Link href={PROVINCE_HUB[code]} className="text-blue-600 hover:underline">tenant rights</Link>
                  </p>
                </div>
                <div className="bg-indigo-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease first — free</h3>
                  <p className="text-indigo-100 text-sm mb-5 leading-relaxed">
                    Before you spend on representation, upload your lease. We&apos;ll flag the issues in
                    plain English so you walk into any consultation prepared.
                  </p>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors text-sm w-full justify-center"
                  >
                    Check My Lease
                  </Link>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                  <h3 className="font-semibold text-slate-900 mb-1.5 text-sm">Represent tenants in {p.name}?</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    Verified lawyers in good standing with the {p.lawSociety} can get a free listing in our {p.name} city directory.
                  </p>
                  <Link href="/for-lawyers" className="text-xs font-semibold text-indigo-700 hover:underline">
                    Get listed free →
                  </Link>
                </div>
              </aside>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
