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
import { ChevronRight, Scale, Phone, Info, Star, Users } from "lucide-react";
import { DIRECTORY_CITIES, HELP_OPTIONS_BY_PROVINCE, PROVINCE_META, getCity, getListingsByCity } from "@/lib/legalHelp";
import { buildMetadata } from "@/lib/seo";
import { CITY_LOCAL, CITY_RULES, TRIBUNAL_INFO, PROVINCE_HUB } from "@/lib/lawyerCities";
import { MapPin, ExternalLink } from "lucide-react";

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
    ? `Tenant Lawyers & Paralegals in ${c.name} | LeasePlain`
    : `Tenant Lawyers & Legal Help in ${c.name} | LeasePlain`;
  const description = `Tenant legal help in ${c.name}, ${p.name}: free legal clinics, advocates and lawyers for rent increase, eviction and repair disputes at the ${p.tribunal}.`;
  return buildMetadata({
    title,
    description,
    path: `/tenant-lawyer/${c.slug}`,
    image: { url: "https://leaseplain.com/og/tenant-lawyer.png", width: 1200, height: 630 },
  });
}

function cityFaqs(name: string, province: "ON" | "BC" | "AB" | "QC" | "MB" | "NS" | "SK" | "NB" | "PE" | "NL") {
  const p = PROVINCE_META[province];
  if (province === "ON") {
    return [
      {
        q: `Do I need a lawyer for a Landlord and Tenant Board hearing in ${name}?`,
        a: `Not necessarily. In Ontario, licensed paralegals can represent tenants at the LTB, often at a lower cost than a lawyer, and community legal clinics can represent eligible lower-income tenants for free. Free Tenant Duty Counsel is also available on your hearing day. Many ${name} tenants resolve their case without hiring a private lawyer.`,
      },
      {
        q: `How much does a tenant paralegal or lawyer cost in ${name}?`,
        a: `Fees vary by the professional and the complexity of your case. Licensed paralegals are generally more affordable than lawyers for LTB matters. Before paying anyone, check whether you qualify for a free community legal clinic, and use the Law Society Referral Service for a free initial consultation.`,
      },
      {
        q: `Where can I get free tenant legal help in ${name}?`,
        a: `Start with your local community legal clinic (funded by Legal Aid Ontario, income-tested) and the Tenant Duty Counsel Program at the LTB. Legal Aid Ontario can direct you to the right clinic at 1-800-668-8258. Steps to Justice and ACTO also offer free self-help information.`,
      },
      {
        q: `Can a paralegal represent me at the LTB in ${name}?`,
        a: `Yes. Ontario is one of the few places where licensed paralegals — regulated by the Law Society of Ontario — can represent tenants at the Landlord and Tenant Board. For most residential tenancy disputes, an experienced landlord-tenant paralegal is a common, cost-effective choice.`,
      },
    ];
  }
  const rep = province === "BC"
    ? "You don't need a lawyer for the Residential Tenancy Branch (RTB) — its process is designed to be used without one, and you can bring an agent or advocate to help."
    : province === "AB"
    ? "You don't need a lawyer for the Residential Tenancy Dispute Resolution Service (RTDRS) — it's built to be accessible, and you can bring an agent or advocate to help."
    : province === "MB"
    ? "You don't need a lawyer for the Residential Tenancies Branch (RTB) — it's designed to be accessible, and tenant advocates can help you prepare."
    : province === "NS"
    ? "You don't need a lawyer for the Residential Tenancies Program — it's designed to be accessible, and community legal services can help you prepare."
    : province === "SK"
    ? "You don't need a lawyer for the Office of Residential Tenancies (ORT) — it's built to be accessible, and free clinics can help you prepare."
    : province === "NB"
    ? "You don't need a lawyer to deal with the Tenant and Landlord Relations Office — the process is designed to be accessible, and PLEIS-NB and community services can help you prepare."
    : province === "PE"
    ? "You don't need a lawyer for the Residential Tenancy Office (IRAC) — it's designed to be accessible, and community legal information can help you prepare."
    : province === "NL"
    ? "You don't need a lawyer for Residential Tenancies (Service NL) — it's designed to be accessible, and PLIAN can help you understand your rights."
    : "You don't need a lawyer for the Tribunal administratif du logement (TAL) — many tenants present their own case, often with help from a local housing committee (comité logement).";
  const freeHelp = province === "BC"
    ? `Start with TRAC (the Tenant Resource & Advisory Centre) for information and templates, and Access Pro Bono for a free legal advice clinic. Local tenant advocates and Legal Aid BC can help eligible lower-income renters in ${name}.`
    : province === "AB"
    ? `Start with CPLEA's plain-language guides, and free clinics like Student Legal Services (Edmonton), Student Legal Assistance (Calgary), Calgary Legal Guidance, or the Edmonton Community Legal Centre. Legal Aid Alberta can help eligible lower-income renters in ${name}.`
    : province === "MB"
    ? `Start with the Residential Tenancies Branch for information and dispute resolution, and tenant advocates such as the Community Unemployed Help Centre. Legal Aid Manitoba can help eligible lower-income renters in ${name}.`
    : province === "NS"
    ? `Start with the Residential Tenancies Program for information, and Dalhousie Legal Aid Service and Nova Scotia Legal Aid for advice. Community services can help eligible renters in ${name} prepare their case.`
    : province === "SK"
    ? `Start with the Office of Residential Tenancies (ORT) for information and forms, and free clinics like CLASSIC and Pro Bono Law Saskatchewan. Legal Aid Saskatchewan can help eligible lower-income renters in ${name}.`
    : province === "NB"
    ? `Start with the Tenant and Landlord Relations Office and PLEIS-NB's plain-language guides. Legal Aid New Brunswick can help eligible lower-income renters in ${name}.`
    : province === "PE"
    ? `Start with the Residential Tenancy Office (IRAC) for forms and information, and Community Legal Information PEI. Legal Aid and community services can help eligible renters in ${name}.`
    : province === "NL"
    ? `Start with Residential Tenancies (Service NL) and PLIAN's legal information line. Newfoundland and Labrador Legal Aid can help eligible lower-income renters in ${name}.`
    : `Start with your local comité logement (housing committee) and Éducaloi's plain-language guides. Quebec's legal aid (aide juridique) can help eligible lower-income renters in ${name}, and housing committees can help you prepare for the TAL.`;
  return [
    {
      q: `Do I need a lawyer to deal with a tenancy dispute in ${name}?`,
      a: `${rep} Free tenant advocates and clinics can also assist eligible ${name} renters. Many tenants resolve their case without hiring a private lawyer.`,
    },
    {
      q: `Where can I get free tenant legal help in ${name}?`,
      a: freeHelp,
    },
    {
      q: `How much does it cost to file a tenancy dispute in ${name}?`,
      a: `${TRIBUNAL_INFO[province].fee} Free advice from advocates and clinics can help you prepare, so many ${name} tenants spend little or nothing on representation.`,
    },
    {
      q: `Can someone represent me at the ${p.tribunal} in ${name}?`,
      a: `Yes. Unlike Ontario, ${p.name} doesn't have a licensed-paralegal regime, but you can get help from advocates or a lawyer, and present your case at the ${p.tribunal}. Free advocates and clinics assist eligible tenants.`,
    },
  ];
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
  const helpOptions = HELP_OPTIONS_BY_PROVINCE[c.province];
  const h1 = c.province === "ON"
    ? `Tenant Lawyers & Paralegals in ${c.name}`
    : `Tenant Lawyers & Legal Help in ${c.name}`;
  const local = CITY_LOCAL[c.slug];
  const tribunal = TRIBUNAL_INFO[c.province];
  const rules = CITY_RULES[c.slug];
  const hub = PROVINCE_HUB[c.province];
  const cityGuide = CITY_GUIDES.has(c.slug) ? `${hub}/${c.slug}` : null;
  const faqs = [...(local?.faqs ?? []), ...cityFaqs(c.name, c.province)];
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
        <main>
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
                    We&apos;re verifying tenant-rights lawyers and paralegals in {c.name} now. In the
                    meantime, use the free options below — or, if you&apos;re a professional, be the first
                    featured here.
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
                  Tell us what&apos;s happening in {c.name} and we&apos;ll help connect you with a
                  tenant-rights professional or the right free service. It only takes a minute.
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
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Tenancy disputes in {c.name} go to the <strong>{tribunal.name}</strong>.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 mb-3">
                    {tribunal.contact.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <p className="text-slate-700 leading-relaxed text-sm"><strong>Filing fee:</strong> {tribunal.fee}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    Source:{" "}
                    <a href={tribunal.sourceHref} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{tribunal.sourceLabel}</a>
                  </p>
                  <p className="text-sm text-slate-700 mt-4">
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

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Province-wide ways to get tenant legal help</h2>
                  <p className="text-slate-600 mb-6">
                    {p.systemNote} Work down this list — most {c.name} tenants can get help without
                    hiring a private lawyer.
                  </p>
                  <div className="space-y-4">
                    {helpOptions.map((opt, i) => (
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
                      LeasePlain is not a law firm and does not provide legal advice. This page helps
                      {" "}{c.name} tenants find qualified help. If you&apos;ve received a notice with a
                      deadline, act quickly — free services are often time-sensitive.
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Know your rights before you call</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    The stronger your understanding of your own case, the more you get out of any
                    consultation — free or paid. These plain-English guides cover the most common
                    {" "}{c.name} tenant issues:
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
                  If you&apos;re a lawyer, {c.province === "ON" ? "paralegal" : "advocate"}, or clinic taking
                  tenant cases in {c.name}, get listed so renters here can find you. We verify credentials
                  with the {p.lawSociety} (or the relevant body) before any listing goes live.
                </p>
                <p className="text-sm text-slate-500">Free during launch.</p>
              </div>
              <GetListedForm />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
