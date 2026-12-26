import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import GetListedForm from "@/components/GetListedForm";
import LawyerCard from "@/components/LawyerCard";
import LeadRequestForm from "@/components/LeadRequestForm";
import { ChevronRight, Scale, Phone, Star, Users } from "lucide-react";
import { DIRECTORY_CITIES, PROVINCE_META, getCity, getListingsByCity } from "@/lib/legalHelp";
import { provinceHelpPath } from "@/lib/provinceHelp";
import { buildMetadata } from "@/lib/seo";
import { CITY_LOCAL, CITY_RULES, TRIBUNAL_INFO, PROVINCE_HUB } from "@/lib/lawyerCities";
import { MapPin, ExternalLink } from "lucide-react";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

// City guides that exist under /canada/<province>/<city> (SEO plan P15 cross-links).
const CITY_GUIDES = new Set([
  "toronto", "ottawa", "mississauga", "hamilton", "brampton", "london", "kitchener", "waterloo", "kingston", "oshawa",
  "vancouver", "burnaby", "surrey", "victoria", "calgary", "edmonton", "montreal", "quebec-city", "laval",
]);

export async function generateStaticParams() {
  return DIRECTORY_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return { title: "City Not Found | LeasePlain" };
  const p = PROVINCE_META[c.province];
  const title = c.province === "ON"
    ? `${c.name} Tenant Lawyers & Paralegals (${p.name})`
    : `${c.name} Tenant Lawyers & Free Clinics (${p.name})`;
  const description = `Free legal clinics, advocates, and tenant lawyers in ${c.name}, ${p.name} for rent, eviction, and repair disputes at the ${p.tribunal}.`;
  return buildMetadata({
    title,
    description,
    path: `/tenant-lawyer/${c.slug}`,
    image: { url: "https://leaseplain.com/og/tenant-lawyer.png", width: 1200, height: 630 },
  });
}

export default async function TenantLawyerCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) notFound();

  const p = PROVINCE_META[c.province];
  const h1 = c.province === "ON"
    ? `Tenant Lawyers & Paralegals in ${c.name}`
    : `Tenant Lawyers & Legal Help in ${c.name}`;
  const local = CITY_LOCAL[c.slug];
  const tribunal = TRIBUNAL_INFO[c.province];
  const rules = CITY_RULES[c.slug];
  const hub = PROVINCE_HUB[c.province];
  const cityGuide = CITY_GUIDES.has(c.slug) ? `${hub}/${c.slug}` : null;
  const faqs = local?.faqs ?? [];
  // JSON-LD only for verified listings with real name/address/phone (none yet).
  const listingSchema = (ls: ReturnType<typeof getListingsByCity>) =>
    ls.length === 0
      ? null
      : {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Tenant legal help listed in ${c.name}`,
          itemListElement: ls.map((l, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item:
              l.address && l.phone
                ? { "@type": "LegalService", name: l.name, telephone: l.phone, address: l.address, ...(l.contactUrl ? { url: l.contactUrl } : {}) }
                : { "@type": "Thing", name: l.name, ...(l.contactUrl ? { url: l.contactUrl } : {}) },
          })),
        };
  const listings = getListingsByCity(c.slug);
  // Prefer other cities in the same province, then fill from the rest.
  const otherCities = [
    ...DIRECTORY_CITIES.filter((o) => o.slug !== c.slug && o.province === c.province),
    ...DIRECTORY_CITIES.filter((o) => o.province !== c.province),
  ].slice(0, 6);

  const ld = listingSchema(listings);

  return (
    <>
      {ld && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      )}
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
                  { label: c.name },
                ]}
              />
              <div className="flex items-center gap-3 mb-4">
                <Scale className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">{h1}</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                {c.blurb} If you&apos;re dealing with a rent increase, an eviction notice, or a repair
                dispute in {c.name}, here&apos;s how to get help — starting with the free options.
              </p>
            </div>
          </section>

          {/* Featured professionals */}
          <section className="py-12 px-4 bg-surface border-b border-line">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-brand" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-ink">Tenant-rights professionals in {c.name}</h2>
              </div>
              {listings.length > 0 ? (
                <>
                  <p className="text-muted mb-6">Verified paralegals and lawyers who take tenant matters in {c.name}.</p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {listings.map((l) => <LawyerCard key={l.name} listing={l} city={c.slug} />)}
                  </div>
                </>
              ) : (
                <div className="rounded-2xl border border-dashed border-line bg-surface-2 p-8 text-center">
                  <p className="text-ink font-semibold mb-1">This spot is open.</p>
                  <p className="text-muted text-sm mb-5 max-w-md mx-auto">
                    We&apos;re verifying tenant-rights professionals in {c.name}. See the free options on the
                    page for {p.name}, or request the first listing here.
                  </p>
                  <Link href="/for-lawyers" className="inline-flex items-center gap-2 bg-brand text-brand-fg font-semibold px-5 py-2.5 rounded-xl hover:bg-brand-hover transition-colors text-sm">
                    Get featured in {c.name} <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Get matched (tenant lead routing) */}
          <section className="py-14 px-4 bg-surface-2 border-b border-line">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <div className="inline-flex items-center gap-2 text-brand font-semibold text-sm mb-3">
                  <Users className="w-4 h-4" aria-hidden="true" /> Get matched
                </div>
                <h2 className="text-2xl font-bold text-ink mb-3">Need help now? We&apos;ll point you in the right direction.</h2>
                <p className="text-muted leading-relaxed mb-4">
                  Tell us what&apos;s happening in {c.name} and we&apos;ll point you to the right help.
                </p>
                <p className="text-sm text-subtle">
                  LeasePlain is not a law firm and this isn&apos;t legal advice — we help renters find the
                  right help.
                </p>
              </div>
              <LeadRequestForm city={c.name} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                {local && (
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Local tenant help in {c.name}</h2>
                    {local.note && <p className="text-slate-700 leading-relaxed mb-4">{local.note}</p>}
                    <ul className="space-y-3">
                      {local.orgs.map((o) => (
                        <li key={o.href} className="rounded-xl border border-slate-200 bg-white p-5">
                          <a href={o.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1">
                            {o.name} <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                          <p className="text-sm text-slate-700 mt-1 leading-relaxed">{o.what}</p>
                          {(o.address || o.phone) && (
                            <p className="text-sm text-slate-600 mt-2 flex flex-wrap gap-x-4 gap-y-1">
                              {o.address && (
                                <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />{o.address}</span>
                              )}
                              {o.phone && (
                                <span className="inline-flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />{o.phone}</span>
                              )}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-slate-500 mt-3">Listed for information, not endorsement. Contact details checked on each organization&apos;s website in December 2026.</p>
                  </div>
                )}

                {rules && rules.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">City rules that affect {c.name} renters</h2>
                    <ul className="space-y-3">
                      {rules.map((r) => (
                        <li key={r.title} className="rounded-xl border border-slate-200 bg-white p-5">
                          <h3 className="font-semibold text-slate-900">{r.title}</h3>
                          <p className="text-sm text-slate-700 mt-1 leading-relaxed">{r.text}</p>
                          <a href={r.href} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-700 hover:underline inline-flex items-center gap-1 mt-2">
                            Source: {r.source} <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Where {c.name} tenants file a dispute</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Tenancy disputes in {c.name} go to the <strong>{tribunal.name}</strong>. Contacts, the filing fee and
                    the official source are on the{" "}
                    <Link href={provinceHelpPath(c.province)} className="text-blue-600 hover:underline">{p.name} tenant legal help page</Link>.
                  </p>
                  <p className="text-sm text-slate-700 mt-3">
                    More for {c.name} renters:{" "}
                    <Link href={hub} className="text-blue-600 hover:underline">{p.name} tenant rights</Link>
                    {cityGuide && (
                      <>
                        {" · "}
                        <Link href={cityGuide} className="text-blue-600 hover:underline">{c.name} renter guide</Link>
                      </>
                    )}
                  </p>
                </div>

                {faqs.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                    <FAQAccordion items={faqs} />
                  </div>
                )}
              </div>

              <aside className="flex flex-col gap-5">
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

                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Other cities</h3>
                  <ul className="flex flex-col gap-2">
                    {otherCities.map((o) => (
                      <li key={o.slug}>
                        <Link href={`/tenant-lawyer/${o.slug}`} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                          <ChevronRight className="w-3 h-3" aria-hidden="true" />
                          Tenant help in {o.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </section>

          {/* Get listed */}
          <section className="py-14 px-4 bg-slate-50 border-t border-slate-100">
            <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Serve tenants in {c.name}?</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Take tenant cases in {c.name}? Get listed. We check credentials with the {p.lawSociety} first.
                </p>
                <p className="text-sm text-slate-500 mb-3">Basic verified listings are free.</p>
                <p className="text-sm text-slate-600">
                  Want featured placement, multi-city coverage, or city sponsorship?{" "}
                  <Link href="/for-lawyers" className="text-indigo-700 font-semibold hover:underline">See all options for legal professionals →</Link>
                </p>
              </div>
              <GetListedForm defaultCity={c.name} defaultProvince={p.name} lawSociety={p.lawSociety} />
            </div>
          </section>
                <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian and U.S. tenant legal-aid and referral resources" />
        </div>
      </main>
        <Footer />
      </div>
    </>
  );
}
