"use client";

import type React from "react";

import { useState } from "react";
import { trackToolUsed } from "@/lib/analytics";
import Navbar from "@/components/Navbar";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import { CalendarClock, CheckCircle, AlertTriangle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import Link from "next/link";

// Rent-increase notice periods by province. ON is 90 days; most others are a
// number of months of written notice. Provinces without a fixed cap still
// require notice and the once-per-12-months rule.
const PROVINCES: Record<string, { name: string; noticeDays?: number; noticeMonths?: number; note: string }> = {
  ON: { name: "Ontario", noticeDays: 90, note: "90 days' written notice on Form N1; increase capped at the guideline unless the unit is post-Nov 2018 exempt." },
  BC: { name: "British Columbia", noticeMonths: 3, note: "3 full months' written notice on the approved RTB form; capped at the annual limit." },
  AB: { name: "Alberta", noticeMonths: 3, note: "3 full tenancy months' notice for a month-to-month tenancy (12 full tenancy weeks week-to-week, 90 days for other periodic tenancies). No rent cap, but no increase until 365 days have passed, and none during a fixed term." },
  QC: { name: "Quebec", noticeMonths: 3, note: "Notice 3–6 months before the lease ends; you can refuse and have the TAL set a fair rent." },
  MB: { name: "Manitoba", noticeMonths: 3, note: "3 months' written notice; capped at the annual guideline (some units exempt)." },
  SK: { name: "Saskatchewan", noticeMonths: 12, note: "For a periodic tenancy, 12 months' written notice; 6 months if the landlord is a member in good standing of a prescribed landlord association. For a periodic tenancy, an increase can't begin within the first 18 months of the tenancy start date (12 months for association members), so the earliest date above may be too early. No rent cap." },
  NS: { name: "Nova Scotia", noticeMonths: 4, note: "4 months' written notice; increase capped at 5% through end of 2027." },
  NB: { name: "New Brunswick", noticeMonths: 6, note: "Six months' written notice; increases are capped at 3% every 12 months." },
  PE: { name: "Prince Edward Island", noticeMonths: 3, note: "3 months' notice; increase capped at the IRAC allowable amount." },
  NL: { name: "Newfoundland & Labrador", noticeMonths: 6, note: "At least 6 months' written notice for a month-to-month or fixed-term tenancy (8 weeks for week-to-week), under s. 16(3) of the Residential Tenancies Act, 2018; no rent cap." },
};

function addMonths(d: Date, m: number) { const x = new Date(d); x.setMonth(x.getMonth() + m); return x; }
function addDays(d: Date, days: number) { const x = new Date(d); x.setDate(x.getDate() + days); return x; }
function fmt(d: Date) { return d.toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" }); }

export default function RentIncreaseDateClient({ children }: { children?: React.ReactNode }) {
  const [lastDate, setLastDate] = useState("");
  const [province, setProvince] = useState("");
  const [result, setResult] = useState<null | { earliest: string; noticeBy: string; note: string }>(null);

  const calculate = () => {
    const p = PROVINCES[province];
    if (!lastDate || !p) { setResult(null); return; }
    const start = new Date(lastDate + "T00:00:00");
    if (isNaN(start.getTime())) { setResult(null); return; }
    const earliest = addMonths(start, 12);
    const noticeBy = p.noticeDays ? addDays(earliest, -p.noticeDays) : addMonths(earliest, -(p.noticeMonths ?? 3));
    setResult({ earliest: fmt(earliest), noticeBy: fmt(noticeBy), note: p.note });
    trackToolUsed("rent_increase_date_calculator", { province });
  };

  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main id="main-content" className="flex-1 py-12 px-4 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <BreadcrumbNav
            className="mb-6 justify-center"
            withSchema={false}
            items={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: "Rent Increase Date Calculator" }]}
          />
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-50 rounded-xl mb-4">
              <CalendarClock className="w-6 h-6 text-indigo-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">When Can My Landlord Raise My Rent?</h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Enter when you moved in (or your last increase) and your province to see the earliest date your
              rent can legally go up — and by when your landlord must give you notice.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="rent-date-field-1" className="block text-sm font-medium text-slate-700 mb-1.5">Move-in date, or date of your last rent increase</label>
                <input id="rent-date-field-1" type="date" value={lastDate}
                  onChange={(e) => { setLastDate(e.target.value); setResult(null); }}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
              <div>
                <label htmlFor="rent-date-field-2" className="block text-sm font-medium text-slate-700 mb-1.5">Province</label>
                <select id="rent-date-field-2" value={province}
                  onChange={(e) => { setProvince(e.target.value); setResult(null); }}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
                  <option value="">Select province…</option>
                  {Object.entries(PROVINCES).map(([code, p]) => <option key={code} value={code}>{p.name}</option>)}
                </select>
              </div>
              <button onClick={calculate} disabled={!lastDate || !province}
                className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Calculate
              </button>
            </div>

            {result && (
              <div aria-live="polite" className="mt-6 space-y-3">
                <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-indigo-900">Earliest your rent can increase: {result.earliest}</p>
                      <p className="text-sm text-indigo-700 mt-1">
                        Rent can only go up once every 12 months, so the earliest legal increase is 12 months
                        after your move-in or last increase.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                  <strong>Notice deadline:</strong> to make that date, your landlord must give you proper
                  written notice on or before <strong>{result.noticeBy}</strong>. {result.note}
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2 text-sm text-amber-800">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  An increase that comes early, more than once in 12 months, or without proper notice generally
                  isn&apos;t valid. Keep paying your lawful rent and object in writing.
                </div>
              </div>
            )}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 mb-8">
            <strong>Estimate, not legal advice.</strong> This tool applies the general once-a-year and
            notice rules. Exact notice periods and exemptions vary — confirm with your provincial tenancy
            authority for your situation.
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8 text-center">
            <p className="text-slate-700 text-sm mb-3">Got an increase notice? Check whether the amount is legal.</p>
            <Link href="/tools/rent-increase-calculator" className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors text-sm">
              Rent Increase Calculator
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <FAQAccordion items={[
            { q: "How often can my landlord raise my rent?", a: "In most provinces, rent can be increased only once every 12 months, and not during the first 12 months of a tenancy. Quebec works differently: rent is normally revised when the lease is renewed. This tool calculates that earliest date from your move-in or last increase." },
            { q: "How much notice does my landlord have to give?", a: "It varies by province: 90 days in Ontario, three months in BC, Manitoba, PEI, and (as a minimum) Quebec, three full tenancy months for a month-to-month tenancy in Alberta (12 full tenancy weeks week-to-week, 90 days for other periodic tenancies; no increase during a fixed term), four months in Nova Scotia, six months in New Brunswick and Newfoundland and Labrador, and 12 months for a periodic tenancy in Saskatchewan (6 months if the landlord belongs to a prescribed landlord association). The notice must be in writing on the correct form." },
            { q: "What if my landlord raises rent too early or without notice?", a: "An increase that ignores the once-a-year rule or the notice period generally isn't valid. Keep paying your existing lawful rent, object in writing, and raise it with your provincial tenancy authority if needed." },
            { q: "Does this apply to every unit?", a: "The once-a-year and notice rules apply broadly, but rent-increase caps have exemptions (for example, newer buildings in Ontario and Manitoba, and no cap at all in Alberta, Saskatchewan, and Newfoundland and Labrador). Check the rules for your province." },
          ]} />
        </div>
        {children && <div className="max-w-3xl mx-auto">{children}</div>}
      </main>
      <Footer />
    </div>
  );
}
