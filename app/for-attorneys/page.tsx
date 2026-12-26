import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import GetListedUSForm from "@/components/GetListedUSForm";
import FAQAccordion from "@/components/FAQAccordion";
import {
  Scale, BadgeCheck, TrendingUp, Users, Star, MapPin, Check, ChevronRight, Handshake, Search, Globe,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Get Listed as a U.S. Tenant-Rights Attorney | LeasePlain",
  description:
    "U.S. tenant-rights attorneys, legal aid organizations, and tenant advocacy groups can apply for a free verified listing on LeasePlain. We confirm active state bar standing before publishing.",
  path: "/for-attorneys",
  ogTitle: "For U.S. Tenant-Rights Attorneys, Legal Aid & Tenant Advocates | LeasePlain",
  ogDescription:
    "Apply for a free verified listing and reach U.S. renters researching eviction notices, security deposits, repairs, and rent increases.",
});

// U.S. states and cities that currently have dedicated tenant-rights guides on
// LeasePlain (mirrors the routes under app/united-states). Keep in sync when
// new state or city pages are published.
const usCoverage: { state: string; href: string; cities: { name: string; slug: string }[] }[] = [
  {
    state: "California",
    href: "/united-states/california",
    cities: [
      { name: "Berkeley", slug: "berkeley" },
      { name: "Beverly Hills", slug: "beverly-hills" },
      { name: "Concord", slug: "concord" },
      { name: "Culver City", slug: "culver-city" },
      { name: "East Palo Alto", slug: "east-palo-alto" },
      { name: "Fresno", slug: "fresno" },
      { name: "Hayward", slug: "hayward" },
      { name: "Inglewood", slug: "inglewood" },
      { name: "Long Beach", slug: "long-beach" },
      { name: "Los Angeles", slug: "los-angeles" },
      { name: "Mountain View", slug: "mountain-view" },
      { name: "Oakland", slug: "oakland" },
      { name: "Pasadena", slug: "pasadena" },
      { name: "Richmond", slug: "richmond" },
      { name: "Sacramento", slug: "sacramento" },
      { name: "San Diego", slug: "san-diego" },
      { name: "San Francisco", slug: "san-francisco" },
      { name: "San Jose", slug: "san-jose" },
      { name: "Santa Ana", slug: "santa-ana" },
      { name: "Santa Monica", slug: "santa-monica" },
      { name: "West Hollywood", slug: "west-hollywood" },
    ],
  },
  {
    state: "Florida",
    href: "/united-states/florida",
    cities: [
      { name: "Fort Lauderdale", slug: "fort-lauderdale" },
      { name: "Jacksonville", slug: "jacksonville" },
      { name: "Miami", slug: "miami" },
      { name: "Orlando", slug: "orlando" },
      { name: "St. Petersburg", slug: "st-petersburg" },
      { name: "Tampa", slug: "tampa" },
    ],
  },
  {
    state: "Georgia",
    href: "/united-states/georgia",
    cities: [
      { name: "Atlanta", slug: "atlanta" },
      { name: "Savannah", slug: "savannah" },
    ],
  },
  {
    state: "Illinois",
    href: "/united-states/illinois",
    cities: [{ name: "Chicago", slug: "chicago" }],
  },
  {
    state: "New York",
    href: "/united-states/new-york",
    cities: [
      { name: "Albany", slug: "albany" },
      { name: "Buffalo", slug: "buffalo" },
      { name: "Ithaca", slug: "ithaca" },
      { name: "Kingston", slug: "kingston" },
      { name: "New York City", slug: "new-york-city" },
      { name: "Rochester", slug: "rochester" },
      { name: "Yonkers", slug: "yonkers" },
    ],
  },
  {
    state: "Pennsylvania",
    href: "/united-states/pennsylvania",
    cities: [
      { name: "Philadelphia", slug: "philadelphia" },
      { name: "Pittsburgh", slug: "pittsburgh" },
    ],
  },
  {
    state: "Texas",
    href: "/united-states/texas",
    cities: [
      { name: "Arlington", slug: "arlington" },
      { name: "Austin", slug: "austin" },
      { name: "Dallas", slug: "dallas" },
      { name: "El Paso", slug: "el-paso" },
      { name: "Fort Worth", slug: "fort-worth" },
      { name: "Houston", slug: "houston" },
      { name: "Plano", slug: "plano" },
      { name: "San Antonio", slug: "san-antonio" },
    ],
  },
  {
    state: "Washington",
    href: "/united-states/washington",
    cities: [
      { name: "Bellevue", slug: "bellevue" },
      { name: "Seattle", slug: "seattle" },
      { name: "Spokane", slug: "spokane" },
      { name: "Tacoma", slug: "tacoma" },
      { name: "Vancouver, WA", slug: "vancouver" },
    ],
  },
];

const stateCount = usCoverage.length;
const cityCount = usCoverage.reduce((n, s) => n + s.cities.length, 0);

const benefits = [
  {
    icon: Users,
    title: "High-intent U.S. renter enquiries",
    desc: "Renters find your listing while researching an eviction notice, a security deposit dispute, a habitability or repair problem, breaking a lease, or a rent increase — not while casually browsing a generic directory.",
  },
  {
    icon: TrendingUp,
    title: "Local authority & direct link",
    desc: "A verified listing on a tenant-rights platform built around state and city law links directly to your firm or intake page and puts your practice in front of renters in the places you serve.",
  },
  {
    icon: BadgeCheck,
    title: "Verified state bar standing",
    desc: "Before any attorney listing goes live, we confirm active good standing with the attorney's state bar association (or the D.C. Bar).",
  },
  {
    icon: Scale,
    title: "Focused on tenant representation",
    desc: "LeasePlain helps renters understand residential leases and tenant rights. Being listed here tells renters that your practice represents tenants in residential housing matters.",
  },
];

const steps = [
  {
    n: 1,
    title: "Submit your practice details",
    desc: "Share your name, firm or organization, state, cities or metro areas served, and practice focus using the form below. It takes about two minutes.",
  },
  {
    n: 2,
    title: "We verify your state bar standing",
    desc: "We confirm active good standing with your state bar association before publishing. Legal aid organizations, tenant advocacy groups, and housing clinics are checked against their public organizational information.",
  },
  {
    n: 3,
    title: "Renters contact you directly",
    desc: "Your verified listing links straight to your website or intake contact, so renters reach you directly.",
  },
];

const tiers = [
  {
    name: "Basic Listing",
    price: "Free",
    highlight: false,
    tagline: "For every verified attorney or organization",
    features: [
      "Verified listing",
      "Listed for one city or metro area",
      "Direct contact / website link",
      "State bar standing check",
    ],
    cta: "Apply for a free listing",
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
      "Listed for multiple cities or metro areas you serve",
      "Highlighted on relevant guides",
    ],
    cta: "Request featured placement",
  },
  {
    name: "City / State Sponsor",
    price: "Let's talk",
    highlight: false,
    tagline: "Own your market",
    features: [
      "Everything in Featured",
      "Exclusive sponsor of a city, metro area, or state",
      "Banner placement on that location's guide",
      "First right of referral for local leads",
      "Co-authored local guides",
    ],
    cta: "Inquire about sponsorship",
  },
];

const faqItems = [
  {
    q: "Who can apply to be listed?",
    a: "Attorneys in active good standing with a U.S. state bar (or the D.C. Bar) who represent residential tenants, legal aid organizations, tenant advocacy groups, and law school housing clinics. We verify each applicant before publishing a listing.",
  },
  {
    q: "How do you verify state bar standing?",
    a: "We check the attorney's standing in the public attorney directory of the relevant state bar association (or the D.C. Bar) and confirm active good standing before the listing goes live. Including your state bar number on the application helps us match your record faster, but it is optional.",
  },
  {
    q: "Can legal aid organizations and tenant advocacy groups be listed?",
    a: "Yes. Legal aid organizations, tenant advocacy groups, and law school housing clinics can apply. Please note any eligibility rules renters should know, such as income limits or the counties you serve, and we will include them on your listing.",
  },
  {
    q: "I am admitted in more than one state. Can I be listed for each?",
    a: "Yes. Choose your primary state in the form and list any other states where you are admitted. We verify standing in each state bar you want to be listed under.",
  },
  {
    q: "Which states and cities does LeasePlain cover?",
    a: `LeasePlain currently publishes tenant-rights guides for ${stateCount} U.S. states and ${cityCount} U.S. cities. Attorneys, legal aid organizations, and tenant advocacy groups in any of the 50 U.S. states or Washington, D.C. can apply — just note the cities or metro areas you serve.`,
  },
  {
    q: "How much does it cost to be listed?",
    a: "A basic verified listing is free. Featured placement and city or state sponsorship are open to our founding cohort and are arranged directly with us — submit the form and select the option you are interested in.",
  },
  {
    q: "How do renter enquiries work?",
    a: "Verified listings show your name, firm or organization, the areas you serve, your practice focus, and a direct link to your website or intake page. Renters contact you directly through that link. For featured members and sponsors, we can also discuss routing local enquiries based on your capacity and preferences.",
  },
];

export default function ForAttorneysPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "LeasePlain Listings for U.S. Tenant-Rights Attorneys",
    description:
      "Verified listings connecting U.S. tenant-rights attorneys, legal aid organizations, and tenant advocacy groups with renters who need help.",
    url: "https://leaseplain.com/for-attorneys",
    provider: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    areaServed: "United States",
    audience: {
      "@type": "Audience",
      audienceType: "U.S. tenant-rights attorneys, legal aid organizations, and tenant advocacy groups",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          {/* Hero */}
          <section className="relative overflow-hidden bg-brand text-brand-fg">
            <div className="max-w-5xl mx-auto px-4 py-16 sm:py-20">
              <BreadcrumbNav
                className="mb-6 [&_a]:text-brand-fg/80 [&_a]:hover:text-brand-fg [&_span]:text-brand-fg/70"
                items={[{ label: "Home", href: "/" }, { label: "For U.S. Attorneys" }]}
              />
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
                <Scale className="w-4 h-4" aria-hidden="true" />
                For U.S. tenant-rights attorneys, legal aid &amp; tenant advocates
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5 max-w-3xl">
                Get listed where U.S. renters look for tenant-rights help
              </h1>
              <p className="speakable-summary text-lg text-brand-fg/85 leading-relaxed max-w-2xl mb-8">
                Tenant-rights attorneys, legal aid organizations, and tenant advocacy groups across the
                United States can apply for a free verified listing on LeasePlain. Renters come here
                when they receive an eviction notice, dispute a security deposit, deal with unsafe
                repairs, or question a rent increase — and want to find qualified help.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#get-listed" className="inline-flex items-center gap-2 bg-accent text-accent-fg font-semibold px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity">
                  Apply to be listed <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link href="/united-states" className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-brand-fg font-semibold px-6 py-3.5 rounded-xl hover:bg-white/20 transition-colors">
                  <Search className="w-4 h-4" aria-hidden="true" /> Browse U.S. tenant-rights guides
                </Link>
              </div>
              <p className="mt-6 text-sm text-brand-fg/80">
                Practicing in Canada?{" "}
                <Link href="/for-lawyers" className="font-semibold underline underline-offset-2 hover:text-brand-fg">
                  Visit the Canadian lawyer listings page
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
                LeasePlain isn&apos;t a generic lawyer directory. It&apos;s a dedicated residential
                tenancy platform, so the renters who find you are already reading about their notice
                or dispute and looking for help that fits their state and city.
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
                  Basic listings are free for every verified attorney and organization. Featured and
                  sponsor placements are open to our founding cohort now — arranged directly with our team.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6 items-stretch">
                {tiers.map((t) => (
                  <div
                    key={t.name}
                    className={`relative rounded-2xl p-7 flex flex-col bg-card ${
                      t.highlight ? "border-2 border-brand shadow-lg" : "border border-line shadow-sm"
                    }`}
                  >
                    {t.highlight && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-brand text-brand-fg text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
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
                        t.highlight ? "bg-brand text-brand-fg hover:bg-brand-hover" : "bg-surface-3 text-ink hover:bg-brand-soft"
                      }`}
                    >
                      {t.cta}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* U.S. coverage */}
          <section className="py-14 px-4 bg-surface-2 border-y border-line">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-2 mb-5">
                <MapPin className="w-5 h-5 text-brand" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-ink">
                  U.S. coverage: {stateCount} states and {cityCount} city guides
                </h2>
              </div>
              <p className="text-muted mb-8 max-w-2xl">
                These are the U.S. states and cities with tenant-rights guides on LeasePlain today.
                Click a state or city to see its guide.{" "}
                <Link href="/united-states" className="font-semibold text-[var(--link)] underline underline-offset-2">
                  See all U.S. guides
                </Link>
                .
              </p>
              <div className="grid md:grid-cols-2 gap-5">
                {usCoverage.map((s) => (
                  <div key={s.href} className="rounded-2xl border border-line bg-card p-5">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <h3 className="font-bold text-ink">
                        <Link href={s.href} className="hover:text-brand hover:underline underline-offset-2">
                          {s.state} tenant rights
                        </Link>
                      </h3>
                      <span className="text-xs text-subtle whitespace-nowrap">
                        {s.cities.length} {s.cities.length === 1 ? "city" : "cities"}
                      </span>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {s.cities.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`${s.href}/${c.slug}`}
                            className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink hover:border-brand hover:text-brand transition-colors"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-card p-5">
                <Globe className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-muted">
                  <span className="font-semibold text-ink">Practicing somewhere else?</span> Attorneys,
                  legal aid organizations, and tenant advocacy groups in any of the 50 U.S. states or
                  Washington, D.C. can apply. Tell us the cities or metro areas you serve.
                </p>
              </div>
            </div>
          </section>

          {/* Application form */}
          <section id="get-listed" className="py-16 px-4 bg-surface scroll-mt-20">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="inline-flex items-center gap-2 text-brand font-semibold text-sm mb-3">
                  <Handshake className="w-4 h-4" aria-hidden="true" /> Join the founding cohort
                </div>
                <h2 className="text-3xl font-bold text-ink mb-3">Apply to be listed</h2>
                <p className="text-muted leading-relaxed mb-5">
                  Tell us about your practice or organization. We confirm active good standing with
                  your state bar before any attorney listing goes live, and we&apos;ll follow up about
                  featured placement or sponsorship if you&apos;re interested.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand mt-0.5 flex-shrink-0" aria-hidden="true" /> Free basic listing for verified tenant-rights attorneys, legal aid organizations, tenant advocacy groups, and housing clinics.</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand mt-0.5 flex-shrink-0" aria-hidden="true" /> Open to applicants in all 50 U.S. states and Washington, D.C.</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand mt-0.5 flex-shrink-0" aria-hidden="true" /> Direct link to your firm or intake page — no long-term commitment.</li>
                </ul>
                <p className="mt-6 text-sm text-muted">
                  Practicing in Canada?{" "}
                  <Link href="/for-lawyers" className="font-semibold text-[var(--link)] underline underline-offset-2">
                    Visit the Canadian lawyer listings page
                  </Link>
                  .
                </p>
              </div>
              <GetListedUSForm />
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 px-4 bg-surface-2 border-t border-line">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-ink mb-6">Questions from U.S. attorneys and advocates</h2>
              <FAQAccordion items={faqItems} />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
