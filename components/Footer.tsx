import Link from "next/link";
import { FOOTER_SOCIAL_PROFILES } from "@/lib/brand";

// Kept deliberately short (about 50 links including the logo). The Navbar
// already links every province, major city, lease clause and tool, so the
// footer focuses on product pages, hubs, and pages with few other inbound links.
const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Lease Analyzer", href: "/lease-analyzer" },
      { label: "Upload Your Lease", href: "/upload" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Example Report", href: "/example-report" },
      { label: "Pricing (Free)", href: "/pricing" },
      { label: "Letter Templates", href: "/letters" },
      { label: "Printable Checklists", href: "/checklists" },
    ],
  },
  {
    heading: "Canada",
    links: [
      { label: "Canada", href: "/canada" },
      { label: "Ontario", href: "/canada/ontario" },
      { label: "British Columbia", href: "/canada/british-columbia" },
      { label: "Alberta", href: "/canada/alberta" },
      { label: "Quebec", href: "/canada/quebec" },
      { label: "Canadian Lease Laws", href: "/canadian-lease-laws" },
      { label: "Renting in Canada", href: "/renting-in-canada" },
      { label: "Rent Increase Rules by Province", href: "/rent-increase-rules-canada" },
      { label: "Deposit Limits by Province", href: "/security-deposit-limits-canada" },
      { label: "Eviction Notice Periods by Province", href: "/eviction-notice-periods-canada" },
      { label: "Landlord Entry Rules by Province", href: "/landlord-entry-rules-canada" },
      { label: "Breaking a Lease by Province", href: "/breaking-a-lease-canada" },
      { label: "Pet Rules by Province", href: "/pet-rules-by-province-canada" },
    ],
  },
  {
    heading: "U.S.",
    links: [
      { label: "United States", href: "/united-states" },
      { label: "U.S. Tenant Rights", href: "/tenant-rights/united-states" },
      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
    ],
  },
  {
    heading: "Tools",
    links: [
      { label: "All Tools", href: "/tools" },
      { label: "Rent Increase Calculator", href: "/tools/rent-increase-calculator" },
      { label: "Deposit Return Calculator", href: "/tools/deposit-calculator" },
      { label: "Notice Period Calculator", href: "/tools/notice-period-calculator" },
      { label: "Clause Red Flag Scanner", href: "/tools/clause-checker" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Glossary", href: "/glossary" },
      { label: "Tenant Q&A", href: "/answers" },
      { label: "Tenant Rights", href: "/tenant-rights" },
      { label: "Lease Clauses", href: "/lease-clauses" },
      { label: "LTB Forms Explained", href: "/ltb-forms" },
      { label: "LTB Fees & Wait Times", href: "/ltb-fees-timeline" },
      { label: "Ontario Rent Increase History", href: "/ontario-rent-increase-history" },
      { label: "Average Rent by City", href: "/average-rent-by-city-canada" },
      { label: "Find a Tenant Lawyer", href: "/tenant-lawyer" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Methodology", href: "/methodology" },
      { label: "Partner With Us", href: "/partners" },
      { label: "For Lawyers: Get Listed (Canada)", href: "/for-lawyers" },
      { label: "For U.S. Attorneys: Get Listed", href: "/for-attorneys" },
      { label: "Embed Our Tools", href: "/widgets" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Legal Disclaimer", href: "/disclaimer" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#0a1628] text-slate-300" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">

        {/* Logo + tagline */}
        <div className="mb-12 flex flex-col gap-2 max-w-xs">
          <Link
            href="/"
            aria-label="LeasePlain home"
            className="inline-flex items-center font-display font-bold text-xl tracking-tight select-none"
          >
            <span className="text-white">Lease</span>
            <span className="text-accent">Plain</span>
            <span className="text-slate-300 font-normal text-sm ml-0.5">.com</span>
          </Link>
          <p className="text-sm text-slate-300 leading-relaxed">
            AI-powered lease analysis for renters across Canada and the U.S. Understand your lease in plain English.
          </p>
          <p className="text-xs text-slate-300">Not a law firm. Not legal advice.</p>
        </div>

        {/* Link columns */}
        <nav aria-label="Footer navigation">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-slate-300 hover:text-white transition-colors leading-snug"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {/* Official social profiles */}
        <nav aria-label="LeasePlain on social media" className="mb-8">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Follow LeasePlain</h3>
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
            {FOOTER_SOCIAL_PROFILES.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LeasePlain on ${p.label} (opens in a new tab)`}
                  className="text-sm text-slate-300 hover:text-white transition-colors leading-snug"
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:grid sm:grid-cols-[1fr_auto] lg:flex lg:flex-row items-center justify-between gap-x-6 gap-y-4 text-xs text-slate-300">
          <p className="text-center sm:text-left lg:shrink-0">&copy; {new Date().getFullYear()} LeasePlain. All rights reserved.</p>
          <p className="text-center leading-relaxed sm:col-span-2 sm:row-start-2 sm:text-left">
            LeasePlain provides general information only and is not a substitute for professional legal advice.
          </p>
          <a
            href="https://directroutedesign.com/?utm_source=client-badge&utm_medium=referral&utm_campaign=site-badge"
            target="_blank"
            rel="noopener"
            aria-label="Crafted by Direct Route Design (opens in a new tab)"
            className="inline-flex shrink-0 max-w-full rounded-xl sm:col-start-2 sm:row-start-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white!"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Serve the unmodified badge SVG as a static file. */}
            <img
              src="/badges/drd-badge-dark.svg"
              alt="Crafted by Direct Route Design"
              width={248}
              height={48}
              loading="lazy"
              className="block h-auto max-w-full"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
