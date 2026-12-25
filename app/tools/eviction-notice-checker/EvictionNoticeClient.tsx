"use client";

import type React from "react";

import { useState } from "react";
import { trackToolUsed } from "@/lib/analytics";
import Navbar from "@/components/Navbar";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import { Shield, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import Link from "next/link";

interface NoticeType {
  label: string;
  requiredDays: number;
  note: string;
  secondaryNote?: string;
}

interface ProvinceData {
  name: string;
  notices: NoticeType[];
}

const PROVINCE_DATA: Record<string, ProvinceData> = {
  ON: {
    name: "Ontario",
    notices: [
      {
        label: "N4 – Non-payment of rent",
        requiredDays: 7,
        note: "For N4s given on or after September 21, 2026, the termination date must be at least 7 days after the notice is given (it was 14 days for monthly tenancies before that). Tenant can void the notice by paying all arrears by the termination date.",
      },
      {
        label: "N5 – Damage or disturbance (first notice)",
        requiredDays: 20,
        note: "First N5 gives the tenant 20 days' notice and a chance to correct the issue within 7 days. If corrected, the landlord cannot file at the LTB.",
      },
      {
        label: "N5 – Damage or disturbance (second within 6 months)",
        requiredDays: 14,
        note: "A second N5 within 6 months of the first requires 14 days' notice. The tenant does not get a chance to correct the issue.",
      },
      {
        label: "N8 – Persistent late payment of rent",
        requiredDays: 60,
        note: "60 days' notice required (28 for daily or weekly tenancies). Since September 21, 2026, the LTB treats rent paid more than seven days late at least three times within six months as persistently late (O. Reg. 516/06, s. 8.1), even if it's eventually paid.",
      },
      {
        label: "N12 – Personal use by landlord or buyer",
        requiredDays: 60,
        note: "60 days' notice required. The landlord or purchaser must also pay one month's rent or offer another acceptable unit, unless the notice is for the landlord's own use (not a purchaser's) and gives at least 120 days' notice (for notices given on or after September 21, 2026). The landlord/buyer must genuinely intend to occupy the unit for at least one year.",
        secondaryNote: "Note: one month's compensation is required unless a landlord's own-use notice gives at least 120 days' notice (for notices given on or after September 21, 2026; purchaser notices always require it).",
      },
      {
        label: "N13 – Demolition, conversion, or major renovation",
        requiredDays: 120,
        note: "120 days' notice required. Compensation is also required. Tenant has a right of first refusal to re-occupy after renovations.",
        secondaryNote: "Note: compensation and right of first refusal apply.",
      },
    ],
  },
  BC: {
    name: "British Columbia",
    notices: [
      {
        label: "10 Day Notice – Non-payment of rent or utilities",
        requiredDays: 10,
        note: "In BC, a non-payment notice requires only 10 days. The tenant can avoid eviction by paying all rent within 5 days of receiving the notice.",
      },
      {
        label: "Three Month Notice – Landlord or purchaser use",
        requiredDays: 90,
        note: "Three months' notice (form RTB-32L or RTB-32P) and one month's rent in compensation when the landlord, a close family member, or a buyer intends to occupy the unit. You have 21 days to dispute.",
      },
      {
        label: "Four Month Notice – Demolition or conversion",
        requiredDays: 120,
        note: "Four months' notice (form RTB-29) and one month's rent for demolition or conversion; you have 30 days to dispute. Renovations aren't done by notice: the landlord needs an RTB order, effective at least 4 months after it's made.",
      },
      {
        label: "One Month Notice – Cause (other breach)",
        requiredDays: 30,
        note: "One month notice for cause such as material breach of tenancy agreement, damage, or illegal activity.",
      },
    ],
  },
  AB: {
    name: "Alberta",
    notices: [
      {
        label: "14-Day Notice – Non-payment of rent",
        requiredDays: 14,
        note: "At least 14 days' notice for non-payment of rent. The notice is void if the tenant pays the rent due and any overdue rent by the termination date in the notice.",
      },
      {
        label: "14-Day Notice – Substantial breach",
        requiredDays: 14,
        note: "At least 14 days' notice for a substantial breach of the lease (e.g. damage, disturbance, illegal activity). The notice must be given at least 14 clear days before the tenancy ends.",
      },
      {
                label: "3-Month Notice – Landlord ends a monthly periodic tenancy",
        requiredDays: 90,
        note: "At least 3 tenancy months' written notice to end a monthly periodic tenancy, and only for a reason the Act allows (e.g. landlord or relative moving in, a completed sale where the buyer asks in writing, demolition). A fixed-term lease ends on its end date without notice.",
      },
      {
        label: "1-Year Notice – Major renovation or condo conversion",
        requiredDays: 365,
        note: "One year's notice to end a periodic tenancy for major renovations that require the unit to be vacant, or for conversion to a condominium. Painting, new flooring and routine maintenance don't count.",
      },
    ],
  },
  GENERIC: {
    name: "Other Province",
    notices: [
      {
        label: "Non-payment notice (typical)",
        requiredDays: 14,
        note: "Most provinces require 14–15 days for a non-payment notice. Check your provincial tenancy authority for exact requirements.",
      },
      {
        label: "General eviction notice (typical)",
        requiredDays: 30,
        note: "Most provinces require approximately 30 days for a general eviction notice. Verify with your provincial tenancy authority.",
      },
    ],
  },
};

const PROVINCE_OPTIONS = [
  { value: "ON", label: "Ontario" },
  { value: "BC", label: "British Columbia" },
  { value: "AB", label: "Alberta" },
  { value: "GENERIC", label: "Manitoba / Saskatchewan / Nova Scotia / New Brunswick / NL / PEI" },
];

const faqs = [
  {
    q: "Do I have to leave when I get an eviction notice?",
    a: "No. An eviction notice (like an N12 or N4) is the first step in a process, not an order to leave. You do not legally have to vacate until a tribunal (like the LTB in Ontario) issues a formal eviction order after a hearing. You have the right to dispute the notice.",
  },
  {
    q: "What happens if I don't respond to an eviction notice?",
    a: "If you ignore the notice and don't pay arrears (for an N4) or don't vacate, the landlord can apply to the tribunal for an eviction order. If you don't attend the hearing, an order may be issued by default. Always respond in writing and attend any scheduled hearings.",
  },
  {
    q: "Can a landlord evict me verbally?",
    a: "No. Eviction notices must be in writing and use the proper form in most provinces (e.g. specific N-forms in Ontario). A verbal notice to leave has no legal effect.",
  },
  {
    q: "What is 'without cause' eviction?",
    a: "Some provinces (like BC) allow landlords to end a tenancy for specific non-fault reasons — such as 3 months' notice for landlord's or a buyer's own use (RTB-32L / RTB-32P), 4 months for demolition or conversion, or an RTB order effective at least 4 months out for renovations (RTA s. 49.2). Ontario requires a specific reason for every eviction notice — there is no 'no-fault' eviction in Ontario outside of specific forms.",
  },
  {
    q: "Can I dispute an eviction notice?",
    a: "Yes. You can respond to an N12 in Ontario by not vacating and waiting for the landlord to apply to the LTB — at which point you can attend the hearing and present your case. You can also file your own applications if the notice is being used in bad faith (e.g. the landlord doesn't actually intend to occupy the unit).",
  },
];

type ResultStatus = "valid" | "invalid" | "review";

interface CheckResult {
  status: ResultStatus;
  requiredDays: number;
  givenDays: number;
  noticeName: string;
  noticeNote: string;
  secondaryNote?: string;
}

export default function EvictionNoticeClient({ children }: { children?: React.ReactNode }) {
  const [province, setProvince] = useState("");
  const [noticeIndex, setNoticeIndex] = useState<string>("");
  const [daysGiven, setDaysGiven] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);

  const provinceData = province ? PROVINCE_DATA[province] : null;

  const handleProvinceChange = (val: string) => {
    setProvince(val);
    setNoticeIndex("");
    setResult(null);
  };

  const handleNoticeChange = (val: string) => {
    setNoticeIndex(val);
    setResult(null);
  };

  const check = () => {
    if (!provinceData || noticeIndex === "" || !daysGiven) return;
    const idx = parseInt(noticeIndex, 10);
    const notice = provinceData.notices[idx];
    if (!notice) return;

    const given = parseInt(daysGiven.replace(/[^0-9]/g, ""), 10);
    if (isNaN(given)) return;

    let status: ResultStatus;
    if (given >= notice.requiredDays) {
      status = "valid";
    } else if (given < notice.requiredDays * 0.75) {
      status = "invalid";
    } else {
      // Close but short — flag for review
      status = "invalid";
    }

    setResult({
      status,
      requiredDays: notice.requiredDays,
      givenDays: given,
      noticeName: notice.label,
      noticeNote: notice.note,
      secondaryNote: notice.secondaryNote,
    });
    trackToolUsed("eviction_notice_checker", { province, result: status });
  };

  const isReady = province && noticeIndex !== "" && daysGiven;

  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main id="main-content" className="flex-1 py-12 px-4 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <BreadcrumbNav
            className="mb-6 justify-center"
            withSchema={false}
            items={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: "Eviction Notice Checker" }]}
          />
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-xl mb-4">
              <Shield className="w-6 h-6 text-slate-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Eviction Notice Validity Checker</h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Check whether an eviction notice meets the legally required notice period for your province.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
            <div className="flex flex-col gap-4">
              {/* Step 1: Province */}
              <div>
                <label htmlFor="eviction-field-1" className="block text-sm font-medium text-slate-700 mb-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-xs font-bold mr-2">1</span>
                  Province
                </label>
                <select id="eviction-field-1"
                  value={province}
                  onChange={(e) => handleProvinceChange(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  <option value="">Select province…</option>
                  {PROVINCE_OPTIONS.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>

              {/* Step 2: Notice type */}
              <div>
                <label htmlFor="eviction-field-2" className="block text-sm font-medium text-slate-700 mb-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-xs font-bold mr-2">2</span>
                  Notice Type
                </label>
                <select id="eviction-field-2"
                  value={noticeIndex}
                  onChange={(e) => handleNoticeChange(e.target.value)}
                  disabled={!provinceData}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:bg-slate-50 disabled:text-slate-400"
                >
                  <option value="">Select notice type…</option>
                  {provinceData?.notices.map((n, i) => (
                    <option key={i} value={i}>{n.label}</option>
                  ))}
                </select>
              </div>

              {/* Step 3: Days given */}
              <div>
                <label htmlFor="eviction-field-3" className="block text-sm font-medium text-slate-700 mb-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-xs font-bold mr-2">3</span>
                  Days of Notice Given
                </label>
                <input id="eviction-field-3"
                  type="number"
                  value={daysGiven}
                  onChange={(e) => { setDaysGiven(e.target.value); setResult(null); }}
                  placeholder="e.g. 14"
                  min="1"
                  disabled={noticeIndex === ""}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:bg-slate-50 disabled:text-slate-400"
                />
              </div>

              <button
                onClick={check}
                disabled={!isReady}
                className="w-full bg-slate-700 text-white font-semibold py-3 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Check Notice
              </button>
            </div>

            {result && (
              <div aria-live="polite" className="mt-6 space-y-4">
                {/* Main verdict */}
                <div className={`rounded-xl border p-4 ${
                  result.status === "valid"
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}>
                  <div className="flex items-start gap-3">
                    {result.status === "valid" ? (
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className={`font-semibold text-sm mb-1 ${
                        result.status === "valid" ? "text-green-900" : "text-red-900"
                      }`}>
                        {result.status === "valid"
                          ? "Notice period appears valid"
                          : "Notice period is too short — this notice may be invalid"}
                      </p>
                      <p className={`text-sm ${
                        result.status === "valid" ? "text-green-800" : "text-red-800"
                      }`}>
                        {result.givenDays} days given — {result.requiredDays} days required for {result.noticeName}.
                      </p>
                    </div>
                  </div>
                </div>

                {/* What comes next */}
                <div className={`bg-white border rounded-xl p-4 ${
                  result.status === "valid" ? "border-green-200" : "border-red-200"
                }`}>
                  <p className="text-sm font-semibold text-slate-900 mb-2">What this means</p>
                  <p className="text-sm text-slate-600 mb-3">{result.noticeNote}</p>
                  {result.secondaryNote && (
                    <p className="text-sm text-slate-600 mb-3">{result.secondaryNote}</p>
                  )}
                  {result.status === "valid" ? (
                    <div className="space-y-2">
                      <p className="text-sm text-slate-700 font-medium">What comes next:</p>
                      <ul className="space-y-1 text-sm text-slate-600 list-disc list-inside">
                        <li>The landlord must still apply to the tribunal for an eviction order — a notice alone does not mean you have to leave.</li>
                        <li>You have the right to attend the tribunal hearing and dispute the eviction.</li>
                        <li>Respond to the notice in writing to document that you received it.</li>
                      </ul>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-sm text-slate-700 font-medium">What you can do:</p>
                      <ul className="space-y-1 text-sm text-slate-600 list-disc list-inside">
                        <li>Write to your landlord in writing, stating that the notice period is insufficient and does not meet legal requirements.</li>
                        <li>Do not vacate based on an invalid notice alone.</li>
                        <li>Contact your provincial tenancy tribunal to file a dispute or seek guidance.</li>
                        <li>Keep all written communications for your records.</li>
                      </ul>
                    </div>
                  )}
                </div>

                {/* Universal reminder */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-800">
                      <strong>Important:</strong> A notice to end tenancy is NOT an eviction order. You do not have to leave until a tribunal issues an eviction order after a hearing.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 mb-8">
            <strong>Not legal advice.</strong> Notice requirements can change and individual circumstances vary. Always verify with your provincial tenancy authority or a legal professional.
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8 text-center">
            <p className="text-slate-700 text-sm mb-3">Have a lease with unusual eviction clauses? LeasePlain analyzes the full text and flags concerning provisions.</p>
            <Link href="/upload" className="inline-flex items-center gap-2 bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-colors text-sm">
              Analyze My Lease Free
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <FAQAccordion items={faqs} />
        </div>
        {children && <div className="max-w-3xl mx-auto">{children}</div>}
      </main>
      <Footer />
    </div>
  );
}
