import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import GetListedForm from "@/components/GetListedForm";
import FAQAccordion from "@/components/FAQAccordion";
import ContextCta from "@/components/ContextCta";
import { ChevronRight, Scale, MapPin, Phone, Info } from "lucide-react";
import { DIRECTORY_CITIES, HELP_OPTIONS_BY_PROVINCE, PROVINCE_META, type Province } from "@/lib/legalHelp";
import { buildMetadata } from "@/lib/seo";
import { provinceHelpPath } from "@/lib/provinceHelp";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Find a Tenant Lawyer in Canada | Legal Help by Province & City",
  description:
    "How to find a tenant-rights lawyer, legal clinic, or tenant advocate anywhere in Canada. Compare free and paid help, see which tribunal hears disputes in each province, and browse 30 cities.",
  path: "/tenant-lawyer",
  ogDescription:
    "Tenant-rights lawyers, legal aid, clinics, and tenant advocates across Canada — free and paid options by province, plus 30 city guides.",
  image: { url: "https://leaseplain.com/og/tenant-lawyer.png", width: 1200, height: 630 },
});

// Provinces listed alphabetically so no single province reads as the default.
const PROVINCES: Array<{ code: Province; label: string }> = [
  { code: "AB", label: "Alberta" },
  { code: "BC", label: "British Columbia" },
  { code: "MB", label: "Manitoba" },
  { code: "NB", label: "New Brunswick" },
  { code: "NL", label: "Newfoundland & Labrador" },
  { code: "NS", label: "Nova Scotia" },
  { code: "ON", label: "Ontario" },
  { code: "PE", label: "Prince Edward Island" },
  { code: "QC", label: "Quebec" },
  { code: "SK", label: "Saskatchewan" },
];

// Statute and tribunal for each province, plus who else (besides a lawyer) can
// speak for a tenant. Kept consistent with the /canada province guides.
const PROVINCE_ROWS: Record<Province, { law: string; tribunal: string; representation: string }> = {
  AB: {
    law: "Residential Tenancies Act",
    tribunal: "Residential Tenancy Dispute Resolution Service (RTDRS), or the courts",
    representation: "Lawyers; you may also bring an agent or advocate",
  },
  BC: {
    law: "Residential Tenancy Act",
    tribunal: "Residential Tenancy Branch (RTB)",
    representation: "Lawyers; you may also bring an agent or advocate",
  },
  MB: {
    law: "Residential Tenancies Act",
    tribunal: "Residential Tenancies Branch (RTB) and the Residential Tenancies Commission",
    representation: "Lawyers; tenant advocates can help you prepare",
  },
  NB: {
    law: "Residential Tenancies Act",
    tribunal: "Tenant and Landlord Relations Office",
    representation: "Lawyers; the office and PLEIS-NB can explain the process",
  },
  NL: {
    law: "Residential Tenancies Act",
    tribunal: "Residential Tenancies (Government Services)",
    representation: "Lawyers; PLIAN offers free legal information",
  },
  NS: {
    law: "Residential Tenancies Act",
    tribunal: "Residential Tenancies Program (Service Nova Scotia)",
    representation: "Lawyers; community legal services can help you prepare",
  },
  ON: {
    law: "Residential Tenancies Act, 2006",
    tribunal: "Landlord and Tenant Board (LTB)",
    representation: "Lawyers and licensed paralegals (regulated by the Law Society of Ontario)",
  },
  PE: {
    law: "Residential Tenancy Act",
    tribunal: "Residential Tenancy Office (IRAC)",
    representation: "Lawyers; Community Legal Information PEI offers plain-language help",
  },
  QC: {
    law: "Civil Code of Québec",
    tribunal: "Tribunal administratif du logement (TAL)",
    representation: "Lawyers, or a mandatary of your choice (a non-lawyer needs a signed written mandate)",
  },
  SK: {
    law: "The Residential Tenancies Act, 2006",
    tribunal: "Office of Residential Tenancies (ORT)",
    representation: "Lawyers; free clinics can help you prepare",
  },
};

const CANADA_WIDE_STEPS = [
  {
    title: "Free legal information and tenant advocates",
    who: "Understand your rights and your deadlines first",
    cost: "Free",
    detail:
      "Every province has free, plain-language tenant information and advocacy groups — for example TRAC in British Columbia, CPLEA in Alberta, housing committees (comités logement) in Quebec, Steps to Justice and ACTO in Ontario, and public legal education groups such as PLEIS-NB, Community Legal Information PEI, and PLIAN in Newfoundland and Labrador. They can explain the rules where you live and help you prepare letters and evidence.",
  },
  {
    title: "Legal aid and community legal clinics",
    who: "Free advice, and sometimes representation, for eligible lower-income tenants",
    cost: "Free (usually income-tested)",
    detail:
      "Each province has a legal aid program, and many communities have legal clinics, student legal clinics, or pro bono advice clinics. Eligibility and the help offered vary by province and by case, so contact your provincial legal aid office early — especially if you have received an eviction notice with a deadline.",
  },
  {
    title: "Representing yourself at the tenancy tribunal",
    who: "The usual route for many residential tenancy disputes",
    cost: "Free, apart from any filing fee",
    detail:
      "Provincial tenancy tribunals — such as BC's RTB, Alberta's RTDRS, Manitoba's Residential Tenancies Branch, Saskatchewan's ORT, Quebec's TAL, and Ontario's LTB — are designed so tenants can present their own case. Bring your lease, rent records, photos, notices, and written messages with your landlord. Depending on the province, you may be able to bring an agent, advocate, or other representative to help.",
  },
  {
    title: "A tenant-rights lawyer",
    who: "For complex disputes, large claims, and appeals",
    cost: "Paid (varies)",
    detail:
      "A lawyer licensed by your province's law society can advise you, negotiate with your landlord, and represent you at a hearing or on appeal. A lawyer is most useful when the facts are disputed, the amount at stake is large, or a tribunal decision is being appealed. Many law societies run a referral service or lawyer directory that can connect you with someone who handles residential tenancy matters.",
  },
  {
    title: "A licensed paralegal (Ontario)",
    who: "An Ontario-specific option for Landlord and Tenant Board matters",
    cost: "Paid (varies)",
    detail:
      "Ontario is different from most provinces: paralegals licensed by the Law Society of Ontario can represent tenants at the Landlord and Tenant Board, often at a lower cost than a lawyer. Outside Ontario, paid representation at a tenancy tribunal is generally provided by lawyers, alongside free clinics and tenant advocates.",
  },
];

const FAQS = [
  {
    q: "How do I find a tenant lawyer in Canada?",
    a: "Start with free help in your province: your provincial legal aid office, a community legal clinic, or a tenant advocacy group can tell you whether you need a lawyer and may be able to help directly. If you do need one, your provincial law society's referral service or lawyer directory can connect you with a lawyer who handles residential tenancy matters. LeasePlain's directory below links to tenant legal help guides for 30 Canadian cities in all 10 provinces.",
  },
  {
    q: "Do I need a lawyer for a residential tenancy tribunal hearing?",
    a: "Not always. Provincial tenancy tribunals — such as BC's Residential Tenancy Branch, Alberta's RTDRS, Manitoba's Residential Tenancies Branch, Saskatchewan's Office of Residential Tenancies, Quebec's Tribunal administratif du logement, and Ontario's Landlord and Tenant Board — are designed so tenants can present their own case. A lawyer (or, in Ontario, a licensed paralegal) can help with complex eviction disputes, large compensation claims, or appeals. Check first whether you qualify for free help from legal aid, a clinic, or a tenant advocate.",
  },
  {
    q: "Which tribunal handles tenant disputes in my province?",
    a: "It depends on where you live. Ontario disputes go to the Landlord and Tenant Board (LTB), British Columbia to the Residential Tenancy Branch (RTB), Alberta to the Residential Tenancy Dispute Resolution Service (RTDRS) or the courts, Quebec to the Tribunal administratif du logement (TAL), Manitoba to the Residential Tenancies Branch, Saskatchewan to the Office of Residential Tenancies (ORT), Nova Scotia to the Residential Tenancies Program, New Brunswick to the Tenant and Landlord Relations Office, Prince Edward Island to the Residential Tenancy Office (IRAC), and Newfoundland and Labrador to Residential Tenancies (Government Services).",
  },
  {
    q: "How much does a tenant lawyer cost in Canada?",
    a: "Costs vary by province, by the complexity of the case, and by who you hire. In Ontario, licensed paralegals are often a lower-cost option for Landlord and Tenant Board matters. Many lawyers offer flat fees for specific steps such as reviewing a notice or attending a hearing, while legal aid, community legal clinics, and tenant advocates are free for eligible tenants. See our breakdown of tenant lawyer costs in Canada at /blog/tenant-lawyer-cost-canada.",
  },
  {
    q: "Can a paralegal represent me in my province?",
    a: "In Ontario, yes: licensed paralegals regulated by the Law Society of Ontario can represent tenants at the Landlord and Tenant Board. In other provinces, paid legal representation is generally provided by lawyers licensed by that province's law society. Some tribunals also let you bring an agent or advocate — for example, BC's RTB and Alberta's RTDRS allow an agent or advocate, and at Quebec's TAL an individual can be represented by a mandatary of their choice, who must provide a signed written mandate if they are not a lawyer.",
  },
  {
    q: "Where can I get free tenant legal help in Canada?",
    a: "Free help usually comes from provincial legal aid, community legal clinics, pro bono advice clinics, and tenant advocacy groups. Examples include TRAC and Access Pro Bono in British Columbia, community legal clinics funded by Legal Aid Ontario and Tenant Duty Counsel at the LTB in Ontario, student legal clinics and community legal centres in Alberta, and housing committees in Quebec. Open your province's tenant legal help page below for the local options.",
  },
  {
    q: "How do tenant-rights lawyers, paralegals, and clinics get listed on LeasePlain?",
    a: "Lawyers in good standing with any Canadian provincial law society, licensed Ontario paralegals, community legal clinics, and tenant advocacy organizations can request a free basic listing using the form below or on our /for-lawyers page. We verify credentials before a listing goes live.",
  },
];

export default function TenantLawyerHubPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Tenant Legal Help by City — Canada",
    url: "https://leaseplain.com/tenant-lawyer",
    itemListElement: DIRECTORY_CITIES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Tenant legal help in ${c.name}`,
      url: `https://leaseplain.com/tenant-lawyer/${c.slug}`,
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Find a Tenant Lawyer in Canada",
    serviceType: "Tenant legal help directory",
    description:
      "A directory that helps renters across Canada find tenant legal help — tenant-rights lawyers, legal aid, community legal clinics, tenant advocates, and licensed Ontario paralegals — with guides for 30 cities in all 10 provinces.",
    url: "https://leaseplain.com/tenant-lawyer",
    provider: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    areaServed: { "@type": "Country", name: "Canada" },
    audience: { "@type": "Audience", audienceType: "Renters in Canada" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav
                className="mb-4"
                items={[
                  { label: "Home", href: "/" },
                  { label: "Find a Tenant Lawyer" },
                ]}
              />
              <div className="flex items-center gap-3 mb-4">
                <Scale className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">Find a Tenant Lawyer in Canada</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Facing an eviction notice, an illegal rent increase, a withheld deposit, or a landlord who
                won&apos;t make repairs? To find a tenant lawyer in Canada, start with the free help in your
                province — legal aid, community legal clinics, and tenant advocates — then consider a
                tenant-rights lawyer for complex disputes or appeals. In Ontario, a licensed paralegal can
                also represent you at the Landlord and Tenant Board. Browse help for 30 cities in all 10
                provinces below.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#provinces" className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors text-sm">
                  Find help in your province <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a href="#cities" className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 font-semibold px-5 py-2.5 rounded-xl hover:border-indigo-300 hover:text-indigo-700 transition-colors text-sm">
                  Browse by city
                </a>
                <Link href="/for-lawyers" className="inline-flex items-center gap-2 text-indigo-700 font-semibold hover:underline text-sm">
                  Are you a tenant lawyer, paralegal, or clinic? Get listed free →
                </Link>
              </div>
            </div>
          </section>

          {/* Canada-wide help ladder */}
          <section className="py-14 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Your options across Canada, from free to full representation</h2>
              <p className="text-slate-600 mb-8 max-w-2xl">
                You don&apos;t always need to hire a lawyer. Start at the top of this list — free and
                lower-cost help resolves many tenant issues. The exact services differ by province, so open
                your province below to see the local options.
              </p>
              <div className="space-y-4">
                {CANADA_WIDE_STEPS.map((opt, i) => (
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
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-start gap-3 rounded-xl bg-blue-50 border border-blue-100 p-4">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-blue-900">
                  LeasePlain is not a law firm and does not provide legal advice. This directory helps you
                  find qualified help. In an emergency, or if you&apos;ve received an eviction notice with a
                  deadline, act quickly — many free services are time-sensitive.
                </p>
              </div>
              <ContextCta variant="lease-check" ctaId="tenant_lawyer_hub_lease_check" className="mt-8" />
            </div>
          </section>

          {/* Province table */}
          <section id="provinces" className="py-12 px-4 bg-slate-50 border-y border-slate-100 scroll-mt-20">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Tenant legal help by province</h2>
              <p className="text-slate-600 mb-6 max-w-3xl">
                Residential tenancy law is provincial, so the law, the tribunal, and who can represent you
                depend on where you rent. Each province page lists the local free services, legal aid, and
                filing details.
              </p>
              {/* Mobile: stacked province cards so no column is cut off */}
              <div className="md:hidden space-y-3">
                {PROVINCES.map((prov) => {
                  const row = PROVINCE_ROWS[prov.code];
                  return (
                    <div key={prov.code} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-3">{prov.label}</h3>
                      <dl className="space-y-2 text-sm">
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tenancy law</dt>
                          <dd className="text-slate-700">{row.law}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Where disputes are heard</dt>
                          <dd className="text-slate-700">{row.tribunal}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Who can represent you</dt>
                          <dd className="text-slate-700">{row.representation}</dd>
                        </div>
                      </dl>
                      <Link href={provinceHelpPath(prov.code)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:underline">
                        {prov.label} help <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  );
                })}
              </div>
              <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Province</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Tenancy law</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Where disputes are heard</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Who can represent you</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Local help</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROVINCES.map((prov) => {
                      const row = PROVINCE_ROWS[prov.code];
                      return (
                        <tr key={prov.code} className="border-t border-slate-100 align-top">
                          <th scope="row" className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">{prov.label}</th>
                          <td className="px-4 py-3 text-slate-700">{row.law}</td>
                          <td className="px-4 py-3 text-slate-700">{row.tribunal}</td>
                          <td className="px-4 py-3 text-slate-700">{row.representation}</td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <Link href={provinceHelpPath(prov.code)} className="text-indigo-700 font-semibold hover:underline">
                              {prov.label} help →
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                Renting in the territories? Yukon disputes go to the Residential Tenancies Office, the
                Northwest Territories uses Rental Officers, and Nunavut has the Nunavut Rental Office.
                LeasePlain doesn&apos;t have territory guides yet, so contact the office directly or your
                territory&apos;s legal aid service.
              </p>

              <h3 className="text-xl font-bold text-slate-900 mt-12 mb-2">Free and paid help in each province</h3>
              <p className="text-slate-600 mb-6 max-w-3xl">
                Open a province to see its step-by-step options, from free information and legal aid to
                lawyers.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {PROVINCES.map((prov) => (
                  <details key={prov.code} className="group rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-3 font-bold text-slate-900">
                      <span>{prov.label}: {PROVINCE_META[prov.code].tribunalFull}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-90 flex-shrink-0" aria-hidden="true" />
                    </summary>
                    <div className="px-5 pb-5 space-y-4">
                      {HELP_OPTIONS_BY_PROVINCE[prov.code].map((opt) => (
                        <div key={opt.title} className="border-l-2 border-indigo-100 pl-4">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h4 className="font-semibold text-slate-900 text-sm">{opt.title}</h4>
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{opt.cost}</span>
                          </div>
                          <p className="text-slate-700 text-sm leading-relaxed mt-1">{opt.detail}</p>
                          {opt.contact && (
                            <p className="mt-1 flex items-center gap-2 text-xs text-slate-600">
                              <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                              {opt.contact}
                            </p>
                          )}
                        </div>
                      ))}
                      <Link href={provinceHelpPath(prov.code)} className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:underline">
                        Full {prov.label} tenant legal help guide <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* City grid */}
          <section id="cities" className="py-12 px-4 border-b border-slate-100 scroll-mt-20">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Find tenant legal help by city</h2>
              {PROVINCES.map((prov) => (
                <div key={prov.code} className="mb-8 last:mb-0">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-3">
                    {prov.label}{" "}
                    <Link href={provinceHelpPath(prov.code)} className="ml-2 text-xs font-semibold normal-case tracking-normal text-indigo-700 hover:underline">
                      Province-wide help →
                    </Link>
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {DIRECTORY_CITIES.filter((c) => c.province === prov.code).map((c) => (
                      <Link
                        key={c.slug}
                        href={`/tenant-lawyer/${c.slug}`}
                        className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                          <span className="font-bold text-slate-900 group-hover:text-indigo-700">{c.name}</span>
                        </div>
                        <p className="text-xs text-slate-500">{c.region}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="py-12 px-4 border-b border-slate-100">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-5">Common questions about finding a tenant lawyer in Canada</h2>
              <FAQAccordion items={FAQS} />
            </div>
          </section>

          {/* Get listed */}
          <section id="get-listed" className="py-14 px-4 scroll-mt-20">
            <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Are you a tenant-rights lawyer, paralegal, or clinic?</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Renters across all 10 Canadian provinces come to LeasePlain when they receive an
                  eviction notice, face a rent increase, or need help with a landlord dispute. Get
                  listed in our 30-city directory so tenants in your area can find you.
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" aria-hidden="true" /> Reach high-intent tenants actively looking for help.</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" aria-hidden="true" /> We verify credentials with the relevant law society before any listing goes live.</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" aria-hidden="true" /> Free during launch.</li>
                </ul>
                <p className="mt-4 text-sm text-slate-600">
                  Want priority placement or to sponsor a city?{" "}
                  <Link href="/for-lawyers" className="text-indigo-700 font-semibold hover:underline">See all options for legal professionals →</Link>
                </p>
              </div>
              <GetListedForm />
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
