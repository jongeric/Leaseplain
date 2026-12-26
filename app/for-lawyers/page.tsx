import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import GetListedForm from "@/components/GetListedForm";
import FAQAccordion from "@/components/FAQAccordion";
import { DIRECTORY_CITIES } from "@/lib/legalHelp";
import {
  Scale, BadgeCheck, TrendingUp, Users, Star, MapPin, Check, ChevronRight, Handshake, Search,
  BookOpen, FileText, HelpCircle,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Get Listed as a Tenant-Rights Lawyer or Paralegal | LeasePlain Canada",
  description: "Reach Canadian renters facing eviction notices, rent increases, and landlord disputes. Verified tenant-rights lawyers across all 10 provinces and licensed Ontario paralegals can get a free basic listing in LeasePlain's 30-city directory.",
  path: "/for-lawyers",
  ogTitle: "For Tenant-Rights Lawyers & Paralegals Across Canada | LeasePlain",
  ogDescription: "Get listed free in LeasePlain's 30-city Canadian directory for verified tenant-rights lawyers and licensed Ontario paralegals.",
  image: { url: "https://leaseplain.com/og/for-lawyers.png", width: 1200, height: 630 },
});

const benefits = [
  {
    icon: Users,
    title: "High-intent renter enquiries",
    desc: "Renters find your profile while researching an eviction notice, an illegal rent increase, a withheld deposit, or a landlord who won't repair — not cold directory browsing.",
  },
  {
    icon: TrendingUp,
    title: "Local authority & direct link",
    desc: "A verified profile on a jurisdiction-specific tenant-rights platform links directly to your firm website and puts your practice in front of renters in the cities you serve.",
  },
  {
    icon: BadgeCheck,
    title: "Verified provincial licensing",
    desc: "We confirm standing with your provincial law society (LSO, LSBC, LSA, Barreau du Québec, LSM, NSBS, LSS, LSNB, LSPEI, or LSNL) before any listing goes live.",
  },
  {
    icon: Scale,
    title: "Built specifically for tenant representation",
    desc: "LeasePlain is dedicated to helping renters understand residential tenancy law. Listing here signals to tenants that your practice handles residential tenancy matters.",
  },
];

const steps = [
  {
    n: 1,
    title: "Submit your practice details",
    desc: "Share your name, firm, province, cities served, and practice focus using the form below. It takes about two minutes.",
  },
  {
    n: 2,
    title: "We verify your credentials",
    desc: "We confirm your standing in the public directory of your provincial law society (or clinic directory for community legal clinics) before publishing.",
  },
  {
    n: 3,
    title: "Renters contact you directly",
    desc: "Your verified profile appears on your city's tenant legal help page with a direct link to your website or intake contact.",
  },
];

const tiers = [
  {
    name: "Basic Listing",
    price: "Free",
    highlight: false,
    tagline: "For every verified professional",
    features: [
      "Verified profile in the directory",
      "Listed in one city",
      "Direct contact / website link",
      "Verified provincial licensing check",
    ],
    cta: "Get listed free",
  },
  {
    name: "Featured",
    price: "Founding cohort",
    highlight: true,
    tagline: "Priority visibility where it counts",
    features: [
      "Everything in Basic",
      "Priority placement above basic listings",
      "Featured badge & richer profile",
      "Listed in multiple cities you serve",
      "Highlighted on relevant guides",
    ],
    cta: "Request featured placement",
  },
  {
    name: "City Sponsor",
    price: "Let's talk",
    highlight: false,
    tagline: "Own your market",
    features: [
      "Everything in Featured",
      "Exclusive sponsor of a city or practice area",
      "Banner placement on that city's page",
      "First right of referral for local leads",
      "Co-authored local guides",
    ],
    cta: "Inquire about sponsorship",
  },
];

const faqItems = [
  {
    q: "Who can be listed in the LeasePlain directory?",
    a: "Lawyers in good standing with any Canadian provincial or territorial law society who handle residential tenant matters, licensed paralegals in good standing with the Law Society of Ontario (who may represent tenants at the Ontario LTB), community legal clinics, and established tenant advocacy organizations. We verify credentials before publishing any listing.",
  },
  {
    q: "Which provinces and cities does the directory cover?",
    a: "LeasePlain currently has dedicated city directory pages across 30 cities in all 10 Canadian provinces — including Toronto, Ottawa, Mississauga, Hamilton, Brampton, London, Kitchener, Waterloo, Kingston, Oshawa, Vancouver, Burnaby, Surrey, Victoria, Calgary, Edmonton, Montreal, Quebec City, Laval, Winnipeg, Brandon, Halifax, Dartmouth, Regina, Saskatoon, Moncton, Fredericton, Saint John, Charlottetown, and St. John's. If you serve another Canadian city or a US state, apply and note your service area.",
  },
  {
    q: "How much does it cost to be listed?",
    a: "A basic verified listing is free. Featured placement and city sponsorship are open to our founding cohort and are arranged directly with us — submit the form below and select the option you are interested in.",
  },
  {
    q: "Which law societies do you verify?",
    a: "We check public standing with the relevant regulator for your province: Law Society of Ontario (LSO, for lawyers and licensed paralegals), Law Society of British Columbia (LSBC), Law Society of Alberta (LSA), Barreau du Québec, Law Society of Manitoba (LSM), Nova Scotia Barristers' Society (NSBS), Law Society of Saskatchewan (LSS), Law Society of New Brunswick (LSNB), Law Society of Prince Edward Island (LSPEI), and Law Society of Newfoundland and Labrador (LSNL).",
  },
  {
    q: "What appears on my profile and how do renters contact me?",
    a: "Verified listings show your name, firm or clinic name, cities served, areas of residential tenancy focus, and a direct link to your website or contact page. Renters contact you directly through your listing. For featured members and city sponsors, we can also discuss routing local enquiries based on your capacity and preferences.",
  },
  {
    q: "Can licensed paralegals outside Ontario be listed?",
    a: "Independent licensed paralegal representation at residential tenancy tribunals is specific to Ontario (regulated by the Law Society of Ontario). Outside Ontario, we list lawyers in good standing with their provincial law society, community legal clinics, and recognized tenant advocacy organizations.",
  },
];

export default function ForLawyersPage() {
  const proServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "LeasePlain Directory for Tenant-Rights Lawyers & Paralegals",
    description:
      "A 30-city Canadian directory connecting verified tenant-rights lawyers across all 10 provinces and licensed Ontario paralegals with renters who need representation.",
    url: "https://leaseplain.com/for-lawyers",
    provider: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    areaServed: "Canada",
    audience: { "@type": "Audience", audienceType: "Tenant-rights lawyers, licensed Ontario paralegals, and community legal clinics" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(proServiceSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          {/* Hero */}
          <section className="relative overflow-hidden bg-brand text-brand-fg">
            <div className="max-w-5xl mx-auto px-4 py-20">
              <BreadcrumbNav
                className="mb-6 [&_a]:text-brand-fg/80 [&_a]:hover:text-brand-fg [&_span]:text-brand-fg/70"
                items={[{ label: "Home", href: "/" }, { label: "For Lawyers" }]}
              />
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
                <Scale className="w-4 h-4" aria-hidden="true" />
                For tenant-rights lawyers &amp; paralegals across Canada
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5 max-w-3xl">
                Grow your tenant-rights practice where Canadian renters are already looking
              </h1>
              <p className="speakable-summary text-lg text-brand-fg/85 leading-relaxed max-w-2xl mb-8">
                Tenant-rights lawyers across all 10 Canadian provinces and licensed Ontario paralegals
                can get a free verified listing in LeasePlain&apos;s 30-city directory. Renters come
                here when facing an eviction notice, rent increase, deposit dispute, or repair issue
                — ready to find qualified help for the LTB, RTB, RTDRS, TAL, or their provincial
                tenancy office.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#get-listed" className="inline-flex items-center gap-2 bg-accent text-accent-fg font-semibold px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity">
                  Get listed free <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link href="/tenant-lawyer" className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-brand-fg font-semibold px-6 py-3.5 rounded-xl hover:bg-white/20 transition-colors">
                  <Search className="w-4 h-4" aria-hidden="true" /> Browse the 30-city directory
                </Link>
              </div>
              <p className="mt-6 text-sm text-brand-fg/80">
                Practicing in the United States? Apply on our{" "}
                <Link href="/for-attorneys" className="font-semibold underline underline-offset-2 hover:text-brand-fg">
                  U.S. Tenant-Rights Attorneys page
                </Link>
                .
              </p>
            </div>
          </section>

          {/* Why list */}
          <section className="py-16 px-4 bg-surface">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-ink mb-3">Why list your practice on LeasePlain</h2>
              <p className="text-muted max-w-2xl mb-10">
                We&apos;re not a generic lawyer directory. We&apos;re a dedicated residential tenancy
                platform, so the renters who find you already understand their notice or dispute and
                are looking for jurisdiction-specific representation.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map((b) => (
                  <div key={b.title} className="rounded-2xl border border-line bg-card p-6 shadow-sm">
                    <div className="w-11 h-11 rounded-xl bg-brand-soft flex items-center justify-center mb-4">
                      <b.icon className="w-5 h-5 text-brand" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-ink mb-1.5">{b.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How it works */}
          <section className="py-16 px-4 bg-surface-2 border-y border-line">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-ink mb-10">How getting listed works</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {steps.map((s) => (
                  <div key={s.n} className="relative rounded-2xl bg-card border border-line p-6">
                    <div className="w-9 h-9 rounded-full bg-brand text-brand-fg font-bold flex items-center justify-center mb-4">{s.n}</div>
                    <h3 className="font-bold text-ink mb-1.5">{s.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Tiers */}
          <section className="py-16 px-4 bg-surface">
            <div className="max-w-5xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <h2 className="text-3xl font-bold text-ink mb-3">Listing options</h2>
                <p className="text-muted">
                  Basic listings are free for every verified professional. Featured and sponsor
                  placements are open to our founding cohort now — arranged directly with our team.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6 items-stretch">
                {tiers.map((t) => (
                  <div
                    key={t.name}
                    className={`relative rounded-2xl p-7 flex flex-col ${
                      t.highlight
                        ? "bg-card border-2 border-brand shadow-lg"
                        : "bg-card border border-line shadow-sm"
                    }`}
                  >
                    {t.highlight && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-brand text-brand-fg text-xs font-bold px-3 py-1 rounded-full">
                        <Star className="w-3 h-3" aria-hidden="true" /> Founding cohort
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-ink mb-1">{t.name}</h3>
                    <p className="text-xs text-muted mb-4">{t.tagline}</p>
                    <p className="text-3xl font-bold text-ink mb-6">{t.price}</p>
                    <ul className="space-y-2.5 text-sm text-muted mb-8 flex-1">
                      {t.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <span className="w-4 h-4 rounded-full bg-brand-soft flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 text-brand" aria-hidden="true" />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#get-listed"
                      className={`text-center font-semibold px-5 py-3 rounded-xl transition-colors text-sm ${
                        t.highlight
                          ? "bg-brand text-brand-fg hover:bg-brand-hover"
                          : "bg-surface-3 text-ink hover:bg-brand-soft"
                      }`}
                    >
                      {t.cta}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Cities strip */}
          <section className="py-14 px-4 bg-surface-2 border-y border-line">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-2 mb-5">
                <MapPin className="w-5 h-5 text-brand" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-ink">30 Canadian cities ready for listings</h2>
              </div>
              <p className="text-muted mb-6 max-w-2xl">
                Our directory spans all 10 provinces. Click any city to see its live tenant legal
                help page, or apply below to get listed in the cities you serve.
              </p>
              <div className="flex flex-wrap gap-2">
                {DIRECTORY_CITIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/tenant-lawyer/${c.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink hover:border-brand hover:text-brand transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> {c.name}
                    <span className="text-xs text-muted">{c.province}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* SEO plan P15: backlink badge for verified listings */}
          <section id="badge" className="py-14 px-4 bg-surface scroll-mt-20">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-ink mb-3">Add this badge to your site</h2>
              <p className="text-muted leading-relaxed mb-5">
                Once your listing is verified and live, add the &ldquo;Listed on LeasePlain&rdquo; badge to your
                website so clients can find your city page. Replace <code className="px-1 rounded bg-surface-2">toronto</code> with
                your city slug from the list above.
              </p>
              <div className="flex items-center gap-6 flex-wrap mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/badges/listed.svg" alt="Listed on LeasePlain" width={180} height={48} loading="lazy" />
              </div>
              <pre className="text-xs bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto whitespace-pre-wrap break-all"><code>{`<a href="https://leaseplain.com/tenant-lawyer/toronto" title="Tenant legal help in Toronto on LeasePlain"><img src="https://leaseplain.com/badges/listed.svg" alt="Listed on LeasePlain" width="180" height="48"></a>`}</code></pre>
              <p className="text-xs text-subtle mt-3">Only for professionals with a verified listing. We may ask you to remove the badge if a listing ends.</p>
            </div>
          </section>

          <section id="get-listed" className="py-16 px-4 bg-surface scroll-mt-20">
            <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="inline-flex items-center gap-2 text-brand font-semibold text-sm mb-3">
                  <Handshake className="w-4 h-4" aria-hidden="true" /> Join the founding cohort
                </div>
                <h2 className="text-3xl font-bold text-ink mb-3">Get listed</h2>
                <p className="text-muted leading-relaxed mb-5">
                  Tell us about your practice. We verify licensing with your provincial law society
                  before any listing goes live, and we&apos;ll follow up about featured placement
                  or city sponsorship if you&apos;re interested.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand mt-0.5 flex-shrink-0" aria-hidden="true" /> Free basic listing for verified lawyers, Ontario paralegals, and legal clinics.</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand mt-0.5 flex-shrink-0" aria-hidden="true" /> Covers 30 cities across all 10 Canadian provinces.</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand mt-0.5 flex-shrink-0" aria-hidden="true" /> Direct link to your firm — no long-term commitment.</li>
                </ul>
              </div>
              <GetListedForm />
            </div>
          </section>

          {/* Authority */}
          <section className="py-16 px-4 bg-surface">
            <div className="max-w-5xl mx-auto">
              <div className="max-w-2xl mb-10">
                <h2 className="text-3xl font-bold text-ink mb-3">A platform built on sourced provincial tenancy guides</h2>
                <p className="text-muted leading-relaxed">
                  You&apos;re not listing on a generic lead aggregator. LeasePlain publishes
                  jurisdiction-specific tenant-rights guides cited directly to official provincial
                  statutes and tenancy boards across Canada — including Ontario&apos;s LTB, BC&apos;s
                  RTB, Alberta&apos;s RTDRS, Quebec&apos;s TAL, and Atlantic &amp; Prairie tenancy
                  offices.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { icon: FileText, label: "In-depth guides", href: "/blog", desc: "Plain-English coverage of eviction notices, rent caps, deposits, and repairs across Canada." },
                  { icon: HelpCircle, label: "Tenant Q&A", href: "/answers", desc: "Direct answers to the exact questions renters search before calling a lawyer." },
                  { icon: TrendingUp, label: "Rent-increase data", href: "/rent-increase-rules-canada", desc: "Citable 2026 & 2027 rent-cap rules across every Canadian province." },
                  { icon: BookOpen, label: "Lease glossary", href: "/glossary", desc: "Definitions for every term in a residential lease." },
                ].map((c) => (
                  <Link key={c.href} href={c.href} className="group rounded-2xl border border-line bg-card p-5 hover:border-brand transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-brand-soft flex items-center justify-center mb-3">
                      <c.icon className="w-5 h-5 text-brand" aria-hidden="true" />
                    </div>
                    <p className="font-bold text-ink group-hover:text-brand mb-1">{c.label}</p>
                    <p className="text-xs text-muted leading-relaxed">{c.desc}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-5 max-w-3xl">
                <BadgeCheck className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-muted">
                  <span className="font-semibold text-ink">Contribute your expertise.</span> Featured
                  members and sponsors can be credited as legal reviewers on guides in their
                  jurisdiction — building visible credibility with both renters and search engines.
                  Ask us about it when you apply.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 px-4 bg-surface-2 border-t border-line">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-ink mb-6">Questions from legal professionals</h2>
              <FAQAccordion items={faqItems} />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
