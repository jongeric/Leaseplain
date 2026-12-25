"use client";

import type React from "react";

import { useState } from "react";
import { useTrackToolResult } from "@/lib/useTrackToolResult";
import Navbar from "@/components/Navbar";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import { BookOpen, ExternalLink } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import Link from "next/link";

interface ProvinceData {
  name: string;
  slug: string;
  legislation: string;
  tribunal: string;
  tribunal_url: string;
  deposit: string;
  rent_control: string;
  notice_rent_increase: string;
  notice_entry: string;
  notice_eviction_nonpayment: string;
  notice_landlord_end: string;
  subletting: string;
  pets: string;
  repairs: string;
  key_protections: string[];
}

// Only these provinces have a dedicated /tenant-rights/[slug] page; the rest
// link to their /canada/[slug] hub page instead, which exists for every province.
const HAS_DEDICATED_TENANT_RIGHTS_PAGE = new Set(["ontario", "british-columbia", "alberta", "quebec"]);

const PROVINCES: Record<string, ProvinceData> = {
  ON: {
    name: "Ontario",
    slug: "ontario",
    legislation: "Residential Tenancies Act, 2006 (RTA)",
    tribunal: "Landlord and Tenant Board (LTB)",
    tribunal_url: "tribunalsontario.ca/ltb",
    deposit: "Last month's rent only (= 1 month rent, earns interest). No security deposit.",
    rent_control: "1.9% guideline for 2027 (2.1% in 2026). Units first occupied after Nov 15, 2018 are exempt.",
    notice_rent_increase: "90 days written notice",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "7 days (N4 form, since Sept 21, 2026)",
    notice_landlord_end: "60 days (N12 for personal use)",
    subletting: "Landlord cannot unreasonably refuse. Right to sublet is protected.",
    pets: "No-pet clauses are void. Landlords cannot evict for having a pet.",
    repairs: "Landlord must maintain the unit in a good state of repair at all times.",
    key_protections: [
      "Rent increases capped annually",
      "Standard lease form mandatory",
      "Above-guideline increases require LTB application",
      "Eviction requires LTB order — notice alone is insufficient",
    ],
  },
  BC: {
    name: "British Columbia",
    slug: "british-columbia",
    legislation: "Residential Tenancy Act (RTA)",
    tribunal: "Residential Tenancy Branch (RTB)",
    tribunal_url: "gov.bc.ca/landlordtenant",
    deposit: "Security deposit: max 0.5x monthly rent. Pet deposit: max 0.5x monthly rent (separate).",
    rent_control: "2.2% allowable increase for 2027 (2.3% in 2026), tied to BC CPI.",
    notice_rent_increase: "3 full calendar months written notice",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "10 days",
    notice_landlord_end: "3 months (landlord or purchaser use), 4 months (demolition or conversion); renovations need an RTB order",
    subletting: "Landlord must consent but cannot unreasonably withhold.",
    pets: "No-pet clauses generally enforceable in BC.",
    repairs: "Landlord must maintain the unit and comply with health/safety standards.",
    key_protections: [
      "Deposit must be returned within 15 days",
      "Tenant can apply for dispute resolution online",
      "Landlord must give 3 months notice for capital expenditure rent increases",
      "Rent increases tied to CPI",
    ],
  },
  AB: {
    name: "Alberta",
    slug: "alberta",
    legislation: "Residential Tenancies Act (RTA)",
    tribunal: "Residential Tenancy Dispute Resolution Service (RTDRS)",
    tribunal_url: "rtdrs.alberta.ca",
    deposit: "Security deposit: max 1x monthly rent.",
    rent_control: "No provincial rent cap. Rent can't be increased until 365 days have passed since the last increase or the start of the tenancy, and not during a fixed term. Periodic tenancy notice: 3 full tenancy months for month-to-month, 12 full tenancy weeks for week-to-week, or 90 days for any other periodic tenancy.",
    notice_rent_increase: "Periodic tenancy: 3 full tenancy months (monthly), 12 full tenancy weeks (weekly), 90 days (other); none during a fixed term",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "At least 14 days",
    notice_landlord_end: "3 tenancy months (monthly periodic, prescribed reason)",
    subletting: "Written landlord consent required. Landlord cannot refuse without reasonable grounds, must give written reasons within 14 days (or consent is deemed), and cannot charge a consent fee.",
    pets: "No-pet clauses are enforceable in Alberta.",
    repairs: "Landlord must ensure the unit is safe and habitable.",
    key_protections: [
      "RTDRS hearings are fast and low-cost",
      "Within 10 days the landlord must return the deposit plus interest, or the balance with a statement of account or an estimate of deductions",
      "If an estimate was given, the final statement and any money owing are due within 30 days",
      "No rent control means increases can be significant",
    ],
  },
  QC: {
    name: "Quebec",
    slug: "quebec",
    legislation: "Civil Code of Québec / Act respecting the Administrative Housing Tribunal",
    tribunal: "Tribunal administratif du logement (TAL)",
    tribunal_url: "tal.gouv.qc.ca",
    deposit: "No security deposits allowed by law. First month's rent only.",
    rent_control: "TAL-controlled formula. Tenant can refuse any increase; landlord must apply to TAL.",
    notice_rent_increase: "3–6 months before lease end (fixed-term), 3 months (month-to-month)",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "TAL process required",
    notice_landlord_end: "6 months before lease end (repossession)",
    subletting: "Written notice required (15 days to reply). Landlord needs a serious reason to refuse a sublet; for lease assignments since Feb 21, 2024, refusing for a non-serious reason ends the lease on the proposed date.",
    pets: "Governed by lease terms — restrictions may be enforceable.",
    repairs: "Landlord must ensure the dwelling is in good condition at the start of and throughout the tenancy.",
    key_protections: [
      "Mandatory standard lease form (bail)",
      "Tenant can refuse rent increases — landlord must go to TAL",
      "Strong anti-repossession rights (especially for tenants 65+ with 10+ years of occupancy meeting income criteria, art. 1959.1)",
      "July 1 lease renewal cycle — changes must be given well in advance",
    ],
  },
  MB: {
    name: "Manitoba",
    slug: "manitoba",
    legislation: "Residential Tenancies Act",
    tribunal: "Residential Tenancies Branch (RTB)",
    tribunal_url: "gov.mb.ca/cca/rtb",
    deposit: "Security deposit: max 0.5x monthly rent.",
    rent_control: "Rent increases require RTB approval above a set guideline.",
    notice_rent_increase: "3 months written notice",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "Notice can be given once rent is three days overdue; the landlord sets the move-out date in the notice",
    notice_landlord_end: "3 to 5 months for own use, demolition or renovation, depending on the vacancy rate",
    subletting: "Landlord consent required.",
    pets: "Governed by lease terms.",
    repairs: "Landlord must maintain the unit in a good state of repair.",
    key_protections: [
      "RTB rent increase approval required above guideline",
      "Deposit must be returned within 14 days",
      "Disputes resolved through the Residential Tenancies Branch (a tenant compensation claim costs $50)",
    ],
  },
  SK: {
    name: "Saskatchewan",
    slug: "saskatchewan",
    legislation: "Residential Tenancies Act, 2006",
    tribunal: "Office of Residential Tenancies (ORT)",
    tribunal_url: "justice.gov.sk.ca/ort",
    deposit: "Security deposit: max 1x monthly rent.",
    rent_control: "No rent control. Any increase allowed.",
    notice_rent_increase: "12 months written notice (6 months if the landlord is in good standing with a prescribed landlord association)",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "Immediate notice once rent is unpaid for 15 days or more (s. 57)",
    notice_landlord_end: "2 months (landlord or close family member/friend occupancy, periodic tenancy); 1 month (purchaser occupancy)",
    subletting: "Governed by lease terms.",
    pets: "Governed by lease terms.",
    repairs: "Landlord must maintain the unit in a habitable condition.",
    key_protections: [
      "ORT hearings are accessible and low-cost",
      "Security deposit protected",
      "Tenant can apply for rent reduction if unit not maintained",
    ],
  },
  NS: {
    name: "Nova Scotia",
    slug: "nova-scotia",
    legislation: "Residential Tenancies Act",
    tribunal: "Director of Residential Tenancies",
    tribunal_url: "novascotia.ca/just/residentialtenancies",
    deposit: "Security deposit: max 0.5x monthly rent.",
    rent_control: "Annual cap applies — check current year's cap.",
    notice_rent_increase: "4 months written notice",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "10 days (Form D), once rent is 3 days overdue; paying in full within the 10 days voids the notice",
    notice_landlord_end: "3 months",
    subletting: "Landlord consent required.",
    pets: "Governed by lease terms.",
    repairs: "Landlord must maintain the unit in a good state of repair.",
    key_protections: [
      "Rent increase cap applies annually",
      "Deposit must be returned within 10 days",
      "Formal dispute process through Director's office",
    ],
  },
  NB: {
    name: "New Brunswick",
    slug: "new-brunswick",
    legislation: "Residential Tenancies Act",
    tribunal: "Tenant and Landlord Relations Office",
    tribunal_url: "gnb.ca/en/topic/family-home-community/renting.html",
    deposit: "Security deposit: max 1x monthly rent.",
    rent_control: "3% annual cap (effective Feb 1, 2025), up to 9% with approval from the Tenant and Landlord Relations Office for renovations.",
    notice_rent_increase: "6 months written notice",
    notice_entry: "24 hours (viewings and inspections); 7 days' written notice (routine maintenance)",
    notice_eviction_nonpayment: "Notice to Vacate: pay within 7 days to stay; a repeat Final Notice to Vacate gives at least 15 days",
    notice_landlord_end: "3 months",
    subletting: "Governed by lease terms.",
    pets: "Governed by lease terms.",
    repairs: "Landlord must maintain the unit.",
    key_protections: [
      "Tenant and Landlord Relations Office handles tenant applications and disputes",
      "Tenant applies to the Tenant and Landlord Relations Office, which holds the deposit; landlord must claim within 7 days from the end of the tenancy",
      "3% annual rent cap as of 2025",
    ],
  },
  PE: {
    name: "Prince Edward Island",
    slug: "prince-edward-island",
    legislation: "Residential Tenancy Act",
    tribunal: "Island Regulatory and Appeals Commission (IRAC)",
    tribunal_url: "irac.pe.ca",
    deposit: "Security deposit: max 1x monthly rent (1 week's rent for weekly tenancies).",
    rent_control: "Increases are capped at the allowable annual increase set by the Director (IRAC); a larger increase needs Rental Office approval.",
    notice_rent_increase: "3 months' written notice on the approved form, within the allowable annual increase set by the Director",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "20 days",
    notice_landlord_end: "4 months (landlord's use, s. 62); purchaser's own use: 2 months, or 4 months for the purchaser's family or caregiver (s. 63)",
    subletting: "Landlord consent required.",
    pets: "Governed by lease terms.",
    repairs: "Landlord must maintain the unit.",
    key_protections: [
      "Rent review through IRAC",
      "Strong process for challenging increases",
      "Dispute resolution through IRAC",
    ],
  },
  NL: {
    name: "Newfoundland & Labrador",
    slug: "newfoundland-and-labrador",
    legislation: "Residential Tenancies Act, 2018",
    tribunal: "Residential Tenancies Office (Government Services)",
    tribunal_url: "assembly.nl.ca/legislation/sr/statutes/r14-2.htm",
    deposit: "Security deposit: max 75% of monthly rent.",
    rent_control: "No rent control.",
    notice_rent_increase: "6 months written notice (month-to-month or fixed term); 8 weeks (week-to-week)",
    notice_entry: "24 hours written notice",
    notice_eviction_nonpayment: "10-day notice once rent is 5 days or more overdue (3 days for week-to-week)",
    notice_landlord_end: "3 months",
    subletting: "Governed by lease terms.",
    pets: "Governed by lease terms.",
    repairs: "Landlord must maintain the unit in a good state of repair.",
    key_protections: [
      "Residential Tenancies Office resolves disputes",
      "Deposit protected with return deadline",
      "No rent control — increases can be significant",
    ],
  },
};

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-2.5 border-b border-slate-100 last:border-b-0">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-sm text-slate-800">{value}</p>
    </div>
  );
}

export default function TenantRightsLookupClient({ children }: { children?: React.ReactNode }) {
  const [province, setProvince] = useState("");
  const data = province ? PROVINCES[province] : null;

  useTrackToolResult("tenant_rights_lookup", data ? province : null, { province });

  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main id="main-content" className="flex-1 py-12 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <BreadcrumbNav
            className="mb-6 justify-center"
            withSchema={false}
            items={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: "Tenant Rights Lookup" }]}
          />
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl mb-4">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Tenant Rights Lookup by Province
            </h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Select your province to instantly see deposit limits, rent control rules, notice periods, and more.
            </p>
          </div>

          {/* Province selector */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
            <label htmlFor="rights-field-1" className="block text-sm font-medium text-slate-700 mb-1.5">
              Select your province
            </label>
            <select id="rights-field-1"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <option value="">Choose province…</option>
              {Object.entries(PROVINCES).map(([code, p]) => (
                <option key={code} value={code}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Results card */}
          {data && (
            <div aria-live="polite" className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
              {/* Card header */}
              <div className="bg-blue-600 px-6 py-5">
                <h2 className="text-xl font-bold text-white mb-1">{data.name}</h2>
                <p className="text-blue-100 text-sm mb-2">{data.legislation}</p>
                <a
                  href={`https://${data.tribunal_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100 hover:text-white bg-blue-700 hover:bg-blue-800 px-3 py-1.5 rounded-lg transition-colors"
                >
                  {data.tribunal}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="p-6">
                {/* 2-column grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Deposit Rules */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Deposit Rules
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed">{data.deposit}</p>
                  </div>

                  {/* Rent Control */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Rent Control
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed">{data.rent_control}</p>
                  </div>
                </div>

                {/* Notice Periods */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Notice Periods
                  </h3>
                  <div className="bg-slate-50 rounded-xl px-4 divide-y divide-slate-100">
                    <InfoRow label="Rent Increase" value={data.notice_rent_increase} />
                    <InfoRow label="Entry" value={data.notice_entry} />
                    <InfoRow label="Eviction (Non-Payment)" value={data.notice_eviction_nonpayment} />
                    <InfoRow label="Landlord Ending Tenancy" value={data.notice_landlord_end} />
                  </div>
                </div>

                {/* Subletting & Pets */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Subletting
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed">{data.subletting}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Pets
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed">{data.pets}</p>
                  </div>
                </div>

                {/* Repairs */}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Landlord Repair Obligations
                  </h3>
                  <p className="text-sm text-slate-800 leading-relaxed">{data.repairs}</p>
                </div>

                {/* Key Protections */}
                <div className="mb-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Key Protections
                  </h3>
                  <ul className="space-y-2">
                    {data.key_protections.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer link */}
                <div className="border-t border-slate-100 pt-4">
                  <Link
                    href={
                      HAS_DEDICATED_TENANT_RIGHTS_PAGE.has(data.slug)
                        ? `/tenant-rights/${data.slug}`
                        : `/canada/${data.slug}`
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Full {data.name} Tenant Rights Guide →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Disclaimer + CTA */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 mb-6">
            <strong>Not legal advice.</strong> Laws change and details vary by situation. Always verify with your provincial tenancy authority or a legal professional.
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8 text-center">
            <p className="text-slate-700 text-sm mb-3">
              Have a lease you want reviewed? LeasePlain analyzes the full text and flags concerning clauses.
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors text-sm"
            >
              Analyze My Lease Free
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <FAQAccordion
            items={[
              {
                q: "Which province has the strongest tenant protections?",
                a: "Ontario and Quebec are generally considered to have the strongest tenant protections in Canada. Ontario's LTB provides robust dispute resolution, and Quebec's TAL controls rent increases and has strong anti-eviction rules. British Columbia also has strong protections with rent control and deposit limits.",
              },
              {
                q: "What is a tenancy tribunal?",
                a: "A tenancy tribunal (like Ontario's LTB or BC's RTB) is a specialized administrative body that handles disputes between landlords and tenants. Filing fees vary by province, and several provinces offer fee waivers; hearings can often be conducted online.",
              },
              {
                q: "Do I need a lawyer to use the tenancy tribunal?",
                a: "No. Tenancy tribunals are designed to be accessible without legal representation. Many tenants self-represent successfully. Free tenant advocacy and legal aid services are also available in most provinces.",
              },
              {
                q: "What's the difference between a fixed-term and month-to-month lease?",
                a: "A fixed-term lease runs for a set period (usually 1 year) and in most provinces the rent cannot be changed during that time (in Saskatchewan, a fixed-term landlord can raise rent during the term by the amount set out in the written agreement). A month-to-month tenancy continues indefinitely: a tenant can end it with proper notice, and in Ontario and most provinces a landlord needs a legal reason as well as proper notice. In most provinces, a fixed-term lease automatically converts to month-to-month when it expires. In Alberta and New Brunswick, a fixed-term lease ends on its end date.",
              },
              {
                q: "Can provincial tenant rights be changed by my lease?",
                a: "No. Lease clauses that attempt to reduce your statutory rights are void. Your provincial Residential Tenancies Act sets minimum protections that cannot be contracted away. The lease can give you more rights, but not fewer.",
              },
            ]}
          />
        </div>
        {children && <div className="max-w-3xl mx-auto">{children}</div>}
      </main>
      <Footer />
    </div>
  );
}
