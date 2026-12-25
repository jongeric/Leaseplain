"use client";

import { useState } from "react";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { track } from "@/lib/analytics";

export interface GetListedFormProps {
  defaultCity?: string;
  defaultProvince?: string;
  lawSociety?: string;
  defaultTier?: "Basic Listing (Free)" | "Featured Placement (Founding Cohort)" | "City Sponsor (Founding Cohort)";
}

const PROVINCE_OPTIONS = [
  "Ontario",
  "British Columbia",
  "Alberta",
  "Quebec",
  "Manitoba",
  "Nova Scotia",
  "Saskatchewan",
  "New Brunswick",
  "Prince Edward Island",
  "Newfoundland & Labrador",
  "Yukon",
  "Northwest Territories",
  "Nunavut",
  "Other / United States",
];

export default function GetListedForm({
  defaultCity = "",
  defaultProvince = "",
  lawSociety,
  defaultTier = "Basic Listing (Free)",
}: GetListedFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const result = await submitForm(data, { subject: "New tenant-lawyer directory listing request" });
    if (result.ok) {
      // No form field values are sent — only where the form was submitted.
      track("lawyer_application_submitted", { page_path: window.location.pathname });
      setStatus("sent");
      form.reset();
    } else {
      setStatus("error");
      setErrorMsg(result.message ?? "Something went wrong. Please try again.");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-3" aria-hidden="true" />
        <p className="font-semibold text-green-900">Thanks — we&apos;ve received your listing request.</p>
        <p className="text-sm text-green-800 mt-1">
          We verify standing against your provincial law society or clinic directory before publishing and will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
      {/* Honeypot */}
      <input type="checkbox" name="_honey" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gl-name" className="block text-xs font-semibold text-slate-700 mb-1">Your name</label>
          <input id="gl-name" name="name" required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
        </div>
        <div>
          <label htmlFor="gl-firm" className="block text-xs font-semibold text-slate-700 mb-1">Firm / clinic name</label>
          <input id="gl-firm" name="firm"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gl-role" className="block text-xs font-semibold text-slate-700 mb-1">I am a…</label>
          <select id="gl-role" name="role"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100">
            <option>Lawyer</option>
            <option>Licensed paralegal (Ontario)</option>
            <option>Community legal clinic</option>
            <option>Tenant advocate / housing organization</option>
          </select>
        </div>
        <div>
          <label htmlFor="gl-lso" className="block text-xs font-semibold text-slate-700 mb-1">
            {lawSociety ? `${lawSociety} licence / bar #` : "Law society / bar number"}
          </label>
          <input id="gl-lso" name="lso_number" placeholder="Optional — for verification"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gl-email" className="block text-xs font-semibold text-slate-700 mb-1">Work email</label>
          <input id="gl-email" name="email" type="email" required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
        </div>
        <div>
          <label htmlFor="gl-website" className="block text-xs font-semibold text-slate-700 mb-1">Website or profile URL</label>
          <input id="gl-website" name="website" type="url" placeholder="https://"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gl-province" className="block text-xs font-semibold text-slate-700 mb-1">Province / region</label>
          <select id="gl-province" name="province" defaultValue={defaultProvince} required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100">
            <option value="" disabled>Select your province or territory</option>
            {PROVINCE_OPTIONS.map((prov) => (
              <option key={prov} value={prov}>{prov}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="gl-cities" className="block text-xs font-semibold text-slate-700 mb-1">Cities you serve</label>
          <input id="gl-cities" name="cities" defaultValue={defaultCity} placeholder="e.g. Toronto, Vancouver, Calgary"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
        </div>
      </div>

      <div>
        <label htmlFor="gl-tier" className="block text-xs font-semibold text-slate-700 mb-1">Listing option</label>
        <select id="gl-tier" name="tier" defaultValue={defaultTier}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100">
          <option value="Basic Listing (Free)">Basic Listing — Free</option>
          <option value="Featured Placement (Founding Cohort)">Featured Placement — Founding cohort</option>
          <option value="City Sponsor (Founding Cohort)">City Sponsor — Founding cohort</option>
        </select>
      </div>

      <div>
        <label htmlFor="gl-msg" className="block text-xs font-semibold text-slate-700 mb-1">Practice focus &amp; anything else we should know</label>
        <textarea id="gl-msg" name="message" rows={3} placeholder="e.g. Evictions, rent disputes, deposit disputes, repairs, languages spoken, free consultations"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
      </div>

      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" /> {errorMsg}
        </p>
      )}

      <button type="submit" disabled={status === "sending"}
        className="inline-flex items-center justify-center gap-2 w-full bg-indigo-600 text-white font-semibold px-5 py-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
        {status === "sending" ? (<><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>) : "Request a listing"}
      </button>
      <p className="text-xs text-slate-400 text-center">
        We verify licensing with your provincial law society before publishing. Basic listings are free.
      </p>
    </form>
  );
}
