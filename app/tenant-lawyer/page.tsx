import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import GetListedForm from "@/components/GetListedForm";
import FAQAccordion from "@/components/FAQAccordion";
import { ChevronRight, Scale, MapPin, Phone, Info } from "lucide-react";
import { DIRECTORY_CITIES, HELP_OPTIONS } from "@/lib/legalHelp";
import { buildMetadata } from "@/lib/seo";
import { provinceHelpPath } from "@/lib/provinceHelp";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Find a Tenant Lawyer or Paralegal Near You | 30 Canadian Cities",
  description: "How to get tenant legal help across all 10 Canadian provinces — community legal clinics, duty counsel, Ontario paralegals, and tenant-rights lawyers. Browse 30 cities and see who can represent you at the LTB, RTB, RTDRS, TAL, or your provincial tenancy board.",
  path: "/tenant-lawyer",
  ogDescription: "Clinics, advocates, paralegals, and tenant-rights lawyers across 30 Canadian cities in all 10 provinces.",
  image: { url: "https://leaseplain.com/og/tenant-lawyer.png", width: 1200, height: 630 },
});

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c") }}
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
                <h1 className="text-4xl font-bold text-slate-900">Find a Tenant Lawyer, Paralegal or Advocate</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Facing an eviction notice, an illegal rent increase, a withheld deposit, or a landlord who
                won&apos;t make repairs? Start with free community legal clinics and duty counsel, or
                find a licensed Ontario paralegal or provincial tenant-rights lawyer across 30 Canadian
                cities in all 10 provinces.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#cities" className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors text-sm">
                  Find help in your city <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link href="/for-lawyers" className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 font-semibold px-5 py-2.5 rounded-xl hover:border-indigo-300 hover:text-indigo-700 transition-colors text-sm">
                  Are you a tenant lawyer or paralegal? Get listed free →
                </Link>
              </div>
            </div>
          </section>

          {/* Help ladder */}
          <section className="py-14 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Your options in Ontario, from free to full representation</h2>
              <p className="text-slate-600 mb-8 max-w-2xl">
                You don&apos;t always need to hire a lawyer. Start at the top of this list — free and
                lower-cost help resolves most tenant issues. The ladder below is for Ontario;{" "}
                <span className="text-slate-700">BC and Alberta have their own free services</span> — open
                any BC or Alberta city page below to see the local options.
              </p>
              <div className="space-y-4">
                {HELP_OPTIONS.map((opt, i) => (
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
                  LeasePlain is not a law firm and does not provide legal advice. This directory helps you
                  find qualified help. In an emergency, or if you&apos;ve received an eviction notice with a
                  deadline, act quickly — many free services are time-sensitive.
                </p>
              </div>
            </div>
          </section>

          {/* City grid */}
          <section id="cities" className="py-8 px-4 bg-slate-50 border-y border-slate-100 scroll-mt-20">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Find tenant legal help by city</h2>
              {([
                { code: "ON", label: "Ontario" },
                { code: "BC", label: "British Columbia" },
                { code: "AB", label: "Alberta" },
                { code: "QC", label: "Quebec" },
                { code: "MB", label: "Manitoba" },
                { code: "NS", label: "Nova Scotia" },
                { code: "SK", label: "Saskatchewan" },
                { code: "NB", label: "New Brunswick" },
                { code: "PE", label: "Prince Edward Island" },
                { code: "NL", label: "Newfoundland & Labrador" },
              ] as const).map((prov) => (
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
              <h2 className="text-2xl font-bold text-slate-900 mb-5">Common questions about hiring a tenant lawyer in Canada</h2>
              <FAQAccordion
                items={[
                  {
                    q: "Do I need a lawyer for a residential tenancy tribunal hearing?",
                    a: "Not always. Provincial tenancy tribunals — like Ontario's LTB, BC's RTB, Alberta's RTDRS, and Quebec's TAL — are designed so tenants can represent themselves. However, representation helps in complex eviction disputes (such as bad-faith N12 or renoviction cases), large compensation claims, or appeals. Start by checking whether you qualify for a free community legal clinic or duty counsel.",
                  },
                  {
                    q: "How much does a tenant lawyer or paralegal cost in Canada?",
                    a: "Costs vary by province, complexity, and whether you hire a lawyer or (in Ontario) a licensed paralegal. Many lawyers and paralegals offer flat fees for discrete steps like reviewing a notice or attending a hearing, while community legal clinics and Tenant Duty Counsel are free for eligible tenants. See our breakdown of tenant lawyer costs in Canada at /blog/tenant-lawyer-cost-canada.",
                  },
                  {
                    q: "Can a paralegal represent me in my province?",
                    a: "Independent licensed paralegals regulated by the Law Society of Ontario can represent tenants at Ontario's Landlord and Tenant Board. In other provinces, paid legal representation is generally provided by lawyers licensed by that province's law society, alongside free community legal clinics and tenant advocacy groups.",
                  },
                  {
                    q: "How do tenant-rights lawyers and paralegals get listed on LeasePlain?",
                    a: "Verified lawyers in good standing with any Canadian provincial law society, licensed Ontario paralegals, and community legal clinics can request a free basic listing using the form below or on our /for-lawyers page.",
                  },
                ]}
              />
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
        </main>
        <Footer />
      </div>
    </>
  );
}
