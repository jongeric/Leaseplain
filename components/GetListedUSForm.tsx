"use client";

import { useState } from "react";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { track } from "@/lib/analytics";

export type USListingTier =
  | "Basic Listing (Free)"
  | "Featured Placement (Founding Cohort)"
  | "City / State Sponsor (Founding Cohort)";

export interface GetListedUSFormProps {
  defaultState?: string;
  defaultTier?: USListingTier;
}

// All 50 U.S. states plus the District of Columbia.
export const US_STATE_OPTIONS = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
  "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois",
  "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts",
  "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
];

const ROLE_OPTIONS = [
  "Tenant-Rights Attorney",
  "Legal Aid Organization",
  "Tenant Advocacy Group",
  "Law School Housing Clinic",
];

const FOCUS_OPTIONS = [
  "Eviction defense",
  "Security deposits",
  "Habitability & repairs",
  "Rent control / increases",
  "Lease review",
  "Fair housing",
];

const inputCls =
  "w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-accent/40";
const labelCls = "block text-xs font-semibold text-ink mb-1";

export default function GetListedUSForm({
  defaultState = "",
  defaultTier = "Basic Listing (Free)",
}: GetListedUSFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    // Combine checkbox values into one readable field for the email.
    const focus = data.getAll("practice_focus").map(String);
    data.delete("practice_focus");
    if (focus.length) data.set("practice_focus", focus.join(", "));
    data.set("country", "US");
    const result = await submitForm(data, { subject: "New LeasePlain US Attorney Directory Application" });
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
      <div role="status" aria-live="polite" className="rounded-2xl border border-line bg-brand-soft p-6 text-center">
        <CheckCircle className="w-8 h-8 text-brand mx-auto mb-3" aria-hidden="true" />
        <p className="font-semibold text-ink">Thanks — we&apos;ve received your application.</p>
        <p className="text-sm text-muted mt-1">
          We confirm active good standing with your state bar before publishing and will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} aria-labelledby="us-form-heading" className="rounded-2xl border border-line bg-card p-6 shadow-sm space-y-4">
      <h3 id="us-form-heading" className="sr-only">U.S. attorney listing application</h3>
      {/* Honeypot */}
      <input type="checkbox" name="_honey" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="country" value="US" />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="us-name" className={labelCls}>Your name</label>
          <input id="us-name" name="name" required autoComplete="name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="us-firm" className={labelCls}>Firm / organization name</label>
          <input id="us-firm" name="firm" autoComplete="organization" className={inputCls} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="us-role" className={labelCls}>Role / practice type</label>
          <select id="us-role" name="role" defaultValue={ROLE_OPTIONS[0]} className={inputCls}>
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="us-bar" className={labelCls}>State bar number (optional, for verification)</label>
          <input id="us-bar" name="state_bar_number" placeholder="Optional" className={inputCls} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="us-email" className={labelCls}>Work email</label>
          <input id="us-email" name="email" type="email" required autoComplete="email" className={inputCls} />
        </div>
        <div>
          <label htmlFor="us-website" className={labelCls}>Website or intake page URL</label>
          <input id="us-website" name="website" type="url" placeholder="https://" autoComplete="url" className={inputCls} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="us-state" className={labelCls}>State where you are admitted</label>
          <select id="us-state" name="state" required defaultValue={defaultState} className={inputCls}>
            <option value="" disabled>Select a state</option>
            {US_STATE_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="us-cities" className={labelCls}>Cities / metro areas served</label>
          <input id="us-cities" name="cities" placeholder="e.g. Los Angeles, Oakland, Chicago" className={inputCls} />
        </div>
      </div>

      <div>
        <label htmlFor="us-other-states" className={labelCls}>Other states where you are admitted (optional)</label>
        <input id="us-other-states" name="other_states_admitted" placeholder="e.g. New Jersey, Pennsylvania" className={inputCls} />
      </div>

      <fieldset>
        <legend className={labelCls}>Practice focus</legend>
        <div className="grid sm:grid-cols-2 gap-2">
          {FOCUS_OPTIONS.map((f, i) => (
            <label key={f} htmlFor={`us-focus-${i}`} className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink cursor-pointer hover:border-brand">
              <input id={`us-focus-${i}`} type="checkbox" name="practice_focus" value={f} className="h-4 w-4 accent-[var(--accent)]" />
              {f}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="us-tier" className={labelCls}>Listing option</label>
        <select id="us-tier" name="tier" defaultValue={defaultTier} className={inputCls}>
          <option value="Basic Listing (Free)">Basic Listing — Free</option>
          <option value="Featured Placement (Founding Cohort)">Featured Placement — Founding cohort</option>
          <option value="City / State Sponsor (Founding Cohort)">City / State Sponsor — Founding cohort</option>
        </select>
      </div>

      <div>
        <label htmlFor="us-msg" className={labelCls}>Anything else we should know</label>
        <textarea id="us-msg" name="message" rows={3} placeholder="e.g. Languages spoken, free consultations, income eligibility for legal aid, counties served"
          className={inputCls} />
      </div>

      {status === "error" && (
        <p role="alert" className="flex items-center gap-2 text-sm font-medium text-red-700 dark:text-red-300">
          <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" /> {errorMsg}
        </p>
      )}

      <button type="submit" disabled={status === "sending"}
        className="inline-flex items-center justify-center gap-2 w-full bg-brand text-brand-fg font-semibold px-5 py-3 rounded-xl hover:bg-brand-hover transition-colors disabled:opacity-60">
        {status === "sending" ? (<><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Sending…</>) : "Apply to be listed"}
      </button>
      <p className="text-xs text-subtle text-center">
        We confirm active good standing with your state bar before publishing. Basic listings are free.
      </p>
    </form>
  );
}
