"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import {
  Menu, X, ChevronDown, ChevronRight,
} from "lucide-react";
import dynamic from "next/dynamic";
import ThemeToggle from "@/components/ThemeToggle";
import SiteSearch from "@/components/SiteSearch";

// ─── Navigation data ────────────────────────────────────────────────────────

const NAV_LOCATIONS = {
  canada: {
    heading: "Canada",
    hub: { label: "All Canada", href: "/canada" },
    provinces: [
      { label: "Ontario", href: "/canada/ontario" },
      { label: "British Columbia", href: "/canada/british-columbia" },
      { label: "Alberta", href: "/canada/alberta" },
      { label: "Quebec", href: "/canada/quebec" },
      { label: "Manitoba", href: "/canada/manitoba" },
      { label: "Nova Scotia", href: "/canada/nova-scotia" },
      { label: "New Brunswick", href: "/canada/new-brunswick" },
      { label: "Saskatchewan", href: "/canada/saskatchewan" },
      { label: "P.E.I.", href: "/canada/prince-edward-island" },
      { label: "Newfoundland", href: "/canada/newfoundland-and-labrador" },
    ],
  },
  cities: [
    { label: "Toronto", href: "/canada/ontario/toronto" },
    { label: "Ottawa", href: "/canada/ontario/ottawa" },
    { label: "Vancouver", href: "/canada/british-columbia/vancouver" },
    { label: "Calgary", href: "/canada/alberta/calgary" },
    { label: "Edmonton", href: "/canada/alberta/edmonton" },
    { label: "Montreal", href: "/canada/quebec/montreal" },
    { label: "Mississauga", href: "/canada/ontario/mississauga" },
    { label: "Hamilton", href: "/canada/ontario/hamilton" },
    { label: "Brampton", href: "/canada/ontario/brampton" },
    { label: "Burnaby", href: "/canada/british-columbia/burnaby" },
    { label: "Surrey", href: "/canada/british-columbia/surrey" },
    { label: "Victoria", href: "/canada/british-columbia/victoria" },
    { label: "London", href: "/canada/ontario/london" },
    { label: "Kitchener", href: "/canada/ontario/kitchener" },
    { label: "Quebec City", href: "/canada/quebec/quebec-city" },
    { label: "Laval", href: "/canada/quebec/laval" },
  ],
  us: {
    heading: "United States",
    hub: { label: "All United States", href: "/united-states" },
    states: [
      { label: "California", href: "/united-states/california" },
      { label: "New York", href: "/united-states/new-york" },
      { label: "Texas", href: "/united-states/texas" },
      { label: "Florida", href: "/united-states/florida" },
      { label: "Illinois", href: "/united-states/illinois" },
      { label: "Washington", href: "/united-states/washington" },
      { label: "Georgia", href: "/united-states/georgia" },
      { label: "Pennsylvania", href: "/united-states/pennsylvania" },
    ],
    cities: [
      { label: "Los Angeles", href: "/united-states/california/los-angeles" },
      { label: "New York City", href: "/united-states/new-york/new-york-city" },
      { label: "Miami", href: "/united-states/florida/miami" },
    ],
    dataHubs: [
      { label: "Security deposit limits", href: "/united-states/security-deposit-limits-by-state" },
      { label: "Rent control", href: "/united-states/rent-control-by-state" },
      { label: "Eviction notice periods", href: "/united-states/eviction-notice-periods-by-state" },
      { label: "Landlord entry rules", href: "/united-states/landlord-entry-rules-by-state" },
    ],
  },
};

const NAV_LEASE_REVIEW = {
  hub: { label: "All Lease Review", href: "/lease-review" },
  links: [
    { label: "Ontario", href: "/lease-review/ontario" },
    { label: "Toronto", href: "/lease-review/toronto" },
    { label: "Vancouver", href: "/lease-review/vancouver" },
    { label: "Alberta", href: "/lease-review/alberta" },
    { label: "Quebec", href: "/lease-review/quebec" },
  ],
};

const NAV_TOOLS = [
  { label: "Rent Increase Calculator", href: "/tools/rent-increase-calculator", desc: "Is the increase legal?" },
  { label: "Deposit Return Calculator", href: "/tools/deposit-calculator", desc: "How much do I get back?" },
  { label: "Deposit Interest Calculator", href: "/tools/deposit-interest-calculator", desc: "Interest owed on your deposit" },
  { label: "Above-Guideline Increase Checker", href: "/tools/agi-checker", desc: "Is the increase legal?" },
  { label: "When Can My Rent Be Raised?", href: "/tools/rent-increase-date-calculator", desc: "Earliest legal increase date" },
  { label: "Move-Out Notice Calculator", href: "/tools/move-out-notice-calculator", desc: "Last day to give notice" },
  { label: "Notice Period Calculator", href: "/tools/notice-period-calculator", desc: "How much notice is required?" },
  { label: "Move-In Cost Calculator", href: "/tools/move-in-cost-calculator", desc: "Total upfront cost" },
  { label: "Lease Break Estimator", href: "/tools/lease-break-calculator", desc: "Breaking lease early?" },
  { label: "Eviction Notice Checker", href: "/tools/eviction-notice-checker", desc: "Is the notice valid?" },
  { label: "Clause Red Flag Scanner", href: "/tools/clause-checker", desc: "Scan a lease clause" },
  { label: "Landlord Action Quiz", href: "/tools/landlord-quiz", desc: "Is my landlord allowed to?" },
  { label: "Tenant Rights Lookup", href: "/tools/tenant-rights-lookup", desc: "Rights by province" },
];

const NAV_CLAUSES = {
  hub: { label: "All Lease Clauses", href: "/lease-clauses" },
  links: [
    { label: "Security Deposit", href: "/lease-clause/security-deposit" },
    { label: "Rent Increase", href: "/lease-clause/rent-increase" },
    { label: "Early Termination", href: "/lease-clause/early-termination" },
    { label: "Maintenance", href: "/lease-clause/maintenance" },
    { label: "Subletting", href: "/lease-clause/subletting" },
    { label: "Late Fees", href: "/lease-clause/late-fees" },
    { label: "Utilities", href: "/lease-clause/utilities" },
    { label: "Pets", href: "/lease-clause/pets" },
    { label: "Guests", href: "/lease-clause/guests" },
    { label: "Repairs", href: "/lease-clause/repairs" },
  ],
};

const NAV_TENANT_RIGHTS = {
  hubs: [
    { label: "Tenant Rights", href: "/tenant-rights" },
    { label: "Canada Tenant Rights", href: "/tenant-rights/canada" },
    { label: "US Tenant Rights", href: "/tenant-rights/united-states" },
  ],
  canada: [
    { label: "Ontario", href: "/tenant-rights/ontario" },
    { label: "Toronto", href: "/tenant-rights/toronto" },
    { label: "British Columbia", href: "/tenant-rights/british-columbia" },
    { label: "Alberta", href: "/tenant-rights/alberta" },
    { label: "Quebec", href: "/tenant-rights/quebec" },
  ],
  topics: [
    { label: "Rent Increase Rules", href: "/tenant-rights/rent-increase-rules" },
    { label: "Breaking a Lease", href: "/tenant-rights/breaking-a-lease" },
    { label: "Landlord Responsibilities", href: "/tenant-rights/landlord-responsibilities" },
    { label: "Eviction Notices", href: "/tenant-rights/eviction-notices" },
    { label: "Repairs & Maintenance", href: "/tenant-rights/repairs-maintenance" },
  ],
};

const NAV_RESOURCES = [
  {
    heading: "Lease Basics",
    hub: "/resources#lease-basics",
    links: [
      { label: "What Is a Lease?", href: "/resources/what-is-a-lease-agreement" },
      { label: "How to Read a Lease", href: "/resources/how-to-read-a-lease" },
      { label: "Lease Agreement Explained", href: "/resources/lease-agreement-explained" },
      { label: "Lease vs Rental Agreement", href: "/resources/lease-vs-rental-agreement" },
    ],
  },
  {
    heading: "Before You Sign",
    hub: "/resources/before-you-sign",
    links: [
      { label: "What to Check Before Signing", href: "/resources/check-before-signing-lease" },
      { label: "Lease Red Flags", href: "/resources/lease-red-flags" },
      { label: "Questions to Ask", href: "/resources/questions-before-signing" },
      { label: "Hidden Lease Fees", href: "/resources/hidden-lease-fees" },
    ],
  },
  {
    heading: "AI Lease Review",
    hub: "/lease-analyzer",
    links: [
      { label: "Free AI Lease Review", href: "/lease-analyzer" },
      { label: "AI vs Lawyer", href: "/resources/ai-lease-review-vs-lawyer" },
      { label: "Is AI Lease Review Accurate?", href: "/resources/is-ai-lease-review-accurate" },
      { label: "LeasePlain vs ChatGPT", href: "/resources/leaseplain-vs-chatgpt" },
    ],
  },
  {
    heading: "Tenant Guides",
    hub: "/resources#tenant-guides",
    links: [
      { label: "First-Time Renter Guide", href: "/resources/first-time-renter-guide" },
      { label: "Student Lease Guide", href: "/resources/student-lease-guide" },
      { label: "Condo Lease Guide", href: "/resources/condo-lease-guide" },
      { label: "Apartment Lease Guide", href: "/resources/apartment-lease-guide" },
    ],
  },
  {
    heading: "Landlord Guides",
    hub: "/resources/landlord-guides",
    links: [
      { label: "Landlord Lease Checklist", href: "/resources/landlord-lease-checklist" },
      { label: "Common Lease Mistakes", href: "/resources/landlord-lease-mistakes" },
      { label: "Should You Pay a Lawyer?", href: "/resources/should-you-pay-lawyer-review-lease" },
      { label: "Upload Lease for Review", href: "/resources/upload-lease-for-review" },
    ],
  },
];

// ─── MegaMenu wrapper ────────────────────────────────────────────────────────

interface MegaMenuProps {
  label: string;
  isActive: boolean;
  align?: "left" | "right";
  children: React.ReactNode;
}

function MegaMenu({ label, isActive, align = "left", children }: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    function handlePointer(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        close();
      }
    }
    document.addEventListener("mousedown", handlePointer);
    return () => document.removeEventListener("mousedown", handlePointer);
  }, [open, close]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      close();
      buttonRef.current?.focus();
    }
  }

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-0.5 whitespace-nowrap shrink-0 text-[13px] 2xl:text-sm font-medium transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1.5 py-1.5 ${
          isActive ? "text-brand dark:text-accent" : "text-muted"
        }`}
      >
        {label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {/* Hidden from layout & focus when closed to avoid overflow and aria-hidden-focus */}
      <div
        role="menu"
        className={`absolute ${align === "right" ? "right-0 left-auto" : "left-0"} top-full mt-2 z-50 bg-white rounded-2xl shadow-xl border border-slate-100 py-4 transition-all duration-150 ${
          open
            ? "block opacity-100 translate-y-0 pointer-events-auto"
            : "hidden"
        }`}
        style={{ minWidth: "min-content" }}
      >
        {children}
      </div>
    </div>
  );
}

// ─── Mega menu panel content ─────────────────────────────────────────────────

function LocationsPanel({ close }: { close: () => void }) {
  return (
    <div className="flex gap-0 px-1" style={{ width: 940 }}>
      {/* Canada provinces */}
      <div className="px-4" style={{ minWidth: 180 }}>
        <Link
          href={NAV_LOCATIONS.canada.hub.href}
          role="menuitem"
          onClick={close}
          className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 hover:text-blue-600 transition-colors"
        >
          {NAV_LOCATIONS.canada.heading}
        </Link>
        <Link
          href={NAV_LOCATIONS.canada.hub.href}
          role="menuitem"
          onClick={close}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline mb-2"
        >
          {NAV_LOCATIONS.canada.hub.label}
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
        </Link>
        {NAV_LOCATIONS.canada.provinces.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            role="menuitem"
            onClick={close}
            className="block px-1 py-1 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="w-px bg-slate-100 mx-1" />

      {/* Canadian cities */}
      <div className="px-4" style={{ minWidth: 190 }}>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Canadian Cities
        </p>
        <div className="grid grid-cols-2 gap-x-2 gap-y-0">
          {NAV_LOCATIONS.cities.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              role="menuitem"
              onClick={close}
              className="block px-1 py-1 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
            >
              {c.label}
            </Link>
          ))}
        </div>
        <Link
          href="/locations"
          role="menuitem"
          onClick={close}
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline mt-2 pl-1"
        >
          All locations
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
        </Link>
      </div>

      <div className="w-px bg-slate-100 mx-1" />

      {/* United States */}
      <div className="px-4" style={{ minWidth: 230 }}>
        <Link
          href={NAV_LOCATIONS.us.hub.href}
          role="menuitem"
          onClick={close}
          className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 hover:text-blue-600 transition-colors"
        >
          {NAV_LOCATIONS.us.heading}
        </Link>
        <Link
          href={NAV_LOCATIONS.us.hub.href}
          role="menuitem"
          onClick={close}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline mb-2"
        >
          {NAV_LOCATIONS.us.hub.label}
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
        </Link>
        <div className="grid grid-cols-2 gap-x-2 gap-y-0">
          {NAV_LOCATIONS.us.states.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              role="menuitem"
              onClick={close}
              className="block px-1 py-1 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
            >
              {s.label}
            </Link>
          ))}
        </div>

        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-3 mb-1">Compare by state</p>
        {NAV_LOCATIONS.us.dataHubs.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            role="menuitem"
            onClick={close}
            className="block px-1 py-1 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            {l.label}
          </Link>
        ))}

        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-3 mb-1">Cities</p>
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 pl-1">
          {NAV_LOCATIONS.us.cities.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              role="menuitem"
              onClick={close}
              className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="w-px bg-slate-100 mx-1" />

      {/* Lease Review */}
      <div className="px-4" style={{ minWidth: 160 }}>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Lease Review
        </p>
        <Link
          href={NAV_LEASE_REVIEW.hub.href}
          role="menuitem"
          onClick={close}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline mb-2"
        >
          {NAV_LEASE_REVIEW.hub.label}
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
        </Link>
        {NAV_LEASE_REVIEW.links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            role="menuitem"
            onClick={close}
            className="block px-1 py-1 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ClausesPanel({ close }: { close: () => void }) {
  return (
    <div className="px-4" style={{ width: 380 }}>
      <Link
        href={NAV_CLAUSES.hub.href}
        role="menuitem"
        onClick={close}
        className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline mb-3 pb-3 border-b border-slate-100"
      >
        {NAV_CLAUSES.hub.label}
        <ChevronRight className="w-3 h-3" aria-hidden="true" />
      </Link>
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
        {NAV_CLAUSES.links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            role="menuitem"
            onClick={close}
            className="px-1 py-1.5 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ToolsPanel({ close }: { close: () => void }) {
  return (
    <div className="px-4" style={{ width: 400 }}>
      <Link
        href="/tools"
        role="menuitem"
        onClick={close}
        className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline mb-3 pb-3 border-b border-slate-100"
      >
        All Free Tools
        <ChevronRight className="w-3 h-3" aria-hidden="true" />
      </Link>
      <div className="grid grid-cols-1 gap-0.5">
        {NAV_TOOLS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            role="menuitem"
            onClick={close}
            className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-slate-50 transition-colors group"
          >
            <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors font-medium">{t.label}</span>
            <span className="text-xs text-slate-400 group-hover:text-slate-500 ml-3 shrink-0">{t.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function TenantRightsPanel({ close }: { close: () => void }) {
  return (
    <div className="flex gap-0 px-1" style={{ width: 560 }}>
      {/* Main hubs */}
      <div className="px-4" style={{ minWidth: 160 }}>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Overview</p>
        {NAV_TENANT_RIGHTS.hubs.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            role="menuitem"
            onClick={close}
            className="block px-1 py-1.5 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors font-medium"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="w-px bg-slate-100 mx-1" />

      {/* Canada provinces */}
      <div className="px-4" style={{ minWidth: 160 }}>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Canada</p>
        {NAV_TENANT_RIGHTS.canada.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            role="menuitem"
            onClick={close}
            className="block px-1 py-1.5 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="w-px bg-slate-100 mx-1" />

      {/* Key topics */}
      <div className="px-4" style={{ minWidth: 180 }}>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Key Topics</p>
        {NAV_TENANT_RIGHTS.topics.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            role="menuitem"
            onClick={close}
            className="block px-1 py-1.5 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ResourcesPanel({ close }: { close: () => void }) {
  return (
    <div className="flex gap-0 px-1" style={{ width: 820 }}>
      {NAV_RESOURCES.map((cat, i) => (
        <div key={cat.heading} className="flex">
          {i > 0 && <div className="w-px bg-slate-100 mx-1" />}
          <div className="px-4" style={{ minWidth: 155 }}>
            <Link
              href={cat.hub}
              role="menuitem"
              onClick={close}
              className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 hover:text-blue-600 transition-colors"
            >
              {cat.heading}
            </Link>
            {cat.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                role="menuitem"
                onClick={close}
                className="block px-1 py-1.5 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors leading-tight"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Mobile section ──────────────────────────────────────────────────────────

interface MobileSection {
  key: string;
  label: string;
  content: React.ReactNode;
}

// Signed-out links render immediately (same markup the server sends). The auth
// client then loads once the browser is idle and swaps in Dashboard / Sign out
// for signed-in users, so it no longer sits in every page's first-load JS.
const NavAuth = dynamic(() => import("@/components/NavAuth"), { ssr: false });

function NavAuthSlot({
  variant,
  pathname,
  closeMobile,
}: {
  variant: "desktop" | "mobile";
  pathname: string | null;
  closeMobile?: () => void;
}) {
  const isAuthAwarePath =
    pathname === "/dashboard" ||
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/upload" ||
    Boolean(pathname?.startsWith("/analysis/"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (isAuthAwarePath) {
      setReady(true);
      return;
    }
    type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
    const w = window as IdleWindow;
    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return;
    }
    const t = setTimeout(() => setReady(true), 800);
    return () => clearTimeout(t);
  }, [isAuthAwarePath]);
  if (ready) return <NavAuth variant={variant} pathname={pathname} closeMobile={closeMobile} />;
  if (variant === "desktop") {
    return (
      <Link href="/login" className="text-sm font-medium text-muted hover:text-ink transition-colors whitespace-nowrap shrink-0">
        Log in
      </Link>
    );
  }
  return (
    <Link href="/login" onClick={closeMobile} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
      Log in
    </Link>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileBtnRef = useRef<HTMLButtonElement>(null);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeMobile();
        mobileBtnRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeMobile]);

  const toggle = (key: string) => setExpanded((v) => (v === key ? null : key));

  const isLocationActive = pathname.startsWith("/canada") || pathname.startsWith("/united-states") || pathname === "/locations" || pathname.startsWith("/lease-review");
  const isClausesActive = pathname.startsWith("/lease-clause");
  const isRightsActive = pathname.startsWith("/tenant-rights");
  const isResourcesActive = pathname.startsWith("/resources");
  const isToolsActive = pathname.startsWith("/tools");
  const isBlogActive = pathname.startsWith("/blog");

  function MobileLinks({ links }: { links: { label: string; href: string }[] }) {
    return (
      <div className="ml-3 pl-3 border-l-2 border-slate-100 mt-1 mb-2 flex flex-col gap-0.5">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={closeMobile}
            className="py-2 px-2 rounded-md text-sm text-muted hover:text-ink hover:bg-slate-50"
          >
            {l.label}
          </Link>
        ))}
      </div>
    );
  }

  const mobileSections: MobileSection[] = [
    {
      key: "tools",
      label: "Free Tools",
      content: (
        <MobileLinks links={[{ label: "All Free Tools", href: "/tools" }, ...NAV_TOOLS.map((t) => ({ label: t.label, href: t.href }))]} />
      ),
    },
    {
      key: "locations",
      label: "Locations",
      content: (
        <>
          <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2 mb-1">Canada — Provinces</p>
          <MobileLinks links={[NAV_LOCATIONS.canada.hub, ...NAV_LOCATIONS.canada.provinces]} />
          <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2 mb-1">Canadian Cities</p>
          <MobileLinks links={NAV_LOCATIONS.cities} />
          <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2 mb-1">United States</p>
          <MobileLinks links={[NAV_LOCATIONS.us.hub, ...NAV_LOCATIONS.us.states, ...NAV_LOCATIONS.us.cities]} />
          <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2 mb-1">U.S. — Compare by State</p>
          <MobileLinks links={NAV_LOCATIONS.us.dataHubs} />
          <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2 mb-1">Lease Review</p>
          <MobileLinks links={[NAV_LEASE_REVIEW.hub, ...NAV_LEASE_REVIEW.links]} />
        </>
      ),
    },
    {
      key: "clauses",
      label: "Lease Clauses",
      content: <MobileLinks links={[NAV_CLAUSES.hub, ...NAV_CLAUSES.links]} />,
    },
    {
      key: "rights",
      label: "Tenant Rights",
      content: (
        <>
          <MobileLinks links={NAV_TENANT_RIGHTS.hubs} />
          <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1 mb-1">Canada</p>
          <MobileLinks links={NAV_TENANT_RIGHTS.canada} />
          <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1 mb-1">Key Topics</p>
          <MobileLinks links={NAV_TENANT_RIGHTS.topics} />
        </>
      ),
    },
    {
      key: "resources",
      label: "Resources",
      content: (
        <>
          {NAV_RESOURCES.map((cat) => (
            <div key={cat.heading}>
              <p className="ml-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2 mb-1">{cat.heading}</p>
              <MobileLinks links={cat.links} />
            </div>
          ))}
        </>
      ),
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-surface/85 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link
          href="/"
          aria-label="LeasePlain home"
          className="flex items-center font-display font-bold text-xl tracking-tight select-none shrink-0"
        >
          <span className="text-ink">Lease</span>
          <span className="text-accent">Plain</span>
          <span className="text-subtle font-normal text-sm ml-0.5">.com</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
          <Link
            href="/lease-analyzer"
            className={`px-1.5 2xl:px-2 py-1.5 text-[13px] 2xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-ink rounded ${
              pathname === "/lease-analyzer" ? "text-brand dark:text-accent" : "text-muted"
            }`}
          >
            Lease Analyzer
          </Link>

          <MegaMenu label="Free Tools" isActive={isToolsActive}>
            <ToolsPanel close={() => {}} />
          </MegaMenu>

          <MegaMenu label="Locations" isActive={isLocationActive}>
            <LocationsPanel close={() => {}} />
          </MegaMenu>

          <MegaMenu label="Lease Clauses" isActive={isClausesActive}>
            <ClausesPanel close={() => {}} />
          </MegaMenu>

          <MegaMenu label="Tenant Rights" isActive={isRightsActive}>
            <TenantRightsPanel close={() => {}} />
          </MegaMenu>

          <MegaMenu label="Resources" isActive={isResourcesActive} align="right">
            <ResourcesPanel close={() => {}} />
          </MegaMenu>

          <Link
            href="/blog"
            className={`px-1.5 2xl:px-2 py-1.5 text-[13px] 2xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-ink rounded ${
              isBlogActive ? "text-brand dark:text-accent" : "text-muted"
            }`}
          >
            Blog
          </Link>

          <Link
            href="/for-lawyers"
            className={`px-1.5 2xl:px-2 py-1.5 text-[13px] 2xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors rounded ${
              pathname === "/for-lawyers"
                ? "text-brand dark:text-accent"
                : "text-brand hover:text-brand-hover dark:text-accent dark:hover:text-ink"
            }`}
          >
            For Lawyers
          </Link>

          <Link
            href="/contact"
            className={`px-1.5 2xl:px-2 py-1.5 text-[13px] 2xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-ink rounded ${
              pathname === "/contact" ? "text-brand dark:text-accent" : "text-muted"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop right */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <span className="hidden 2xl:inline-flex"><SiteSearch variant="bar" /></span>
          <span className="2xl:hidden inline-flex"><SiteSearch variant="icon" /></span>
          <ThemeToggle />
          <NavAuthSlot variant="desktop" pathname={pathname} />
          <Link
            href="/upload"
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-accent text-accent-fg text-[13px] 2xl:text-sm font-semibold px-3 2xl:px-3.5 py-2 rounded-lg hover:opacity-90 transition-opacity shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Check My Lease
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="xl:hidden flex items-center gap-1">
          <SiteSearch variant="icon" />
          <ThemeToggle />
          <button
          ref={mobileBtnRef}
          type="button"
          className="p-2 text-muted hover:text-ink rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="xl:hidden border-t border-slate-100 bg-white max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-3 flex flex-col gap-0.5">

            <Link href="/lease-analyzer" onClick={closeMobile} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              Lease Analyzer
            </Link>
            <Link href="/how-it-works" onClick={closeMobile} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              How It Works
            </Link>

            {mobileSections.map(({ key, label, content }) => (
              <div key={key}>
                <button
                  type="button"
                  onClick={() => toggle(key)}
                  aria-expanded={expanded === key}
                  className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {label}
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${expanded === key ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {expanded === key && content}
              </div>
            ))}

            <Link href="/blog" onClick={closeMobile} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              Blog
            </Link>

            <Link href="/for-lawyers" onClick={closeMobile} className="py-2.5 px-3 rounded-lg text-sm font-semibold text-brand dark:text-accent hover:bg-brand-soft">
              For Lawyers
            </Link>

            <Link href="/partners" onClick={closeMobile} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              Partners
            </Link>

            <Link href="/contact" onClick={closeMobile} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              Contact
            </Link>

            <NavAuthSlot variant="mobile" pathname={pathname} closeMobile={closeMobile} />

            <div className="pt-2 pb-1">
              <Link
                href="/upload"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 bg-accent text-accent-fg text-sm font-semibold px-4 py-3 rounded-lg hover:opacity-90 w-full"
              >
                Check My Lease
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
