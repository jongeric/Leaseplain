"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback, useId } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";
import ThemeToggle from "@/components/ThemeToggle";
import SmbBanner from "@/components/SmbBanner";
import SiteSearch from "@/components/SiteSearch";

// ─── Navigation data ────────────────────────────────────────────────────────

type NavLink = { label: string; href: string };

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
    ] as NavLink[],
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
  ] as NavLink[],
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
    ] as NavLink[],
    cities: [
      { label: "Los Angeles", href: "/united-states/california/los-angeles" },
      { label: "New York City", href: "/united-states/new-york/new-york-city" },
      { label: "Miami", href: "/united-states/florida/miami" },
    ] as NavLink[],
    dataHubs: [
      { label: "Security deposit limits", href: "/united-states/security-deposit-limits-by-state" },
      { label: "Rent control", href: "/united-states/rent-control-by-state" },
      { label: "Eviction notice periods", href: "/united-states/eviction-notice-periods-by-state" },
      { label: "Landlord entry rules", href: "/united-states/landlord-entry-rules-by-state" },
    ] as NavLink[],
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
  ] as NavLink[],
};

const NAV_TOOLS = [
  { label: "Rent Increase Calculator", href: "/tools/rent-increase-calculator", desc: "Is the increase legal?" },
  { label: "Deposit Return Calculator", href: "/tools/deposit-calculator", desc: "How much do I get back?" },
  { label: "Deposit Interest Calculator", href: "/tools/deposit-interest-calculator", desc: "Interest owed on your deposit" },
  { label: "Above-Guideline Increase Checker", href: "/tools/agi-checker", desc: "Will an above-guideline raise hold up?" },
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

// The 8 most useful tools shown in the desktop Tools dropdown (2 columns × 4).
const NAV_TOOLS_FEATURED_HREFS = [
  "/tools/rent-increase-calculator",
  "/tools/deposit-calculator",
  "/tools/clause-checker",
  "/tools/move-out-notice-calculator",
  "/tools/agi-checker",
  "/tools/deposit-interest-calculator",
  "/tools/eviction-notice-checker",
  "/tools/notice-period-calculator",
];
const NAV_TOOLS_FEATURED = NAV_TOOLS_FEATURED_HREFS.map(
  (href) => NAV_TOOLS.find((t) => t.href === href)!,
);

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
  ] as NavLink[],
};

const NAV_TENANT_RIGHTS = {
  hubs: [
    { label: "Tenant Rights", href: "/tenant-rights" },
    { label: "Canada Tenant Rights", href: "/tenant-rights/canada" },
    { label: "US Tenant Rights", href: "/tenant-rights/united-states" },
  ] as NavLink[],
  canada: [
    { label: "Ontario", href: "/tenant-rights/ontario" },
    { label: "Toronto", href: "/tenant-rights/toronto" },
    { label: "British Columbia", href: "/tenant-rights/british-columbia" },
    { label: "Alberta", href: "/tenant-rights/alberta" },
    { label: "Quebec", href: "/tenant-rights/quebec" },
  ] as NavLink[],
  topics: [
    { label: "Rent Increase Rules", href: "/tenant-rights/rent-increase-rules" },
    { label: "Breaking a Lease", href: "/tenant-rights/breaking-a-lease" },
    { label: "Landlord Responsibilities", href: "/tenant-rights/landlord-responsibilities" },
    { label: "Eviction Notices", href: "/tenant-rights/eviction-notices" },
    { label: "Repairs & Maintenance", href: "/tenant-rights/repairs-maintenance" },
  ] as NavLink[],
};

const NAV_LAWYERS = [
  {
    label: "Canada — Lawyers & Paralegals",
    href: "/for-lawyers",
    desc: "Canadian tenant-rights lawyers & Ontario paralegals",
  },
  {
    label: "United States — Tenant Attorneys",
    href: "/for-attorneys",
    desc: "U.S. tenant-rights attorneys, legal aid & clinics",
  },
];

const NAV_RESOURCES = [
  {
    heading: "Lease Basics",
    hub: "/resources#lease-basics",
    links: [
      { label: "What Is a Lease?", href: "/resources/what-is-a-lease-agreement" },
      { label: "How to Read a Lease", href: "/resources/how-to-read-a-lease" },
      { label: "Lease Agreement Explained", href: "/resources/lease-agreement-explained" },
      { label: "Lease vs Rental Agreement", href: "/resources/lease-vs-rental-agreement" },
    ] as NavLink[],
  },
  {
    heading: "Before You Sign",
    hub: "/resources/before-you-sign",
    links: [
      { label: "What to Check Before Signing", href: "/resources/check-before-signing-lease" },
      { label: "Lease Red Flags", href: "/resources/lease-red-flags" },
      { label: "Questions to Ask", href: "/resources/questions-before-signing" },
      { label: "Hidden Lease Fees", href: "/resources/hidden-lease-fees" },
    ] as NavLink[],
  },
  {
    heading: "AI Lease Review",
    hub: "/lease-analyzer",
    links: [
      { label: "Free AI Lease Review", href: "/lease-analyzer" },
      { label: "AI vs Lawyer", href: "/resources/ai-lease-review-vs-lawyer" },
      { label: "Is AI Lease Review Accurate?", href: "/resources/is-ai-lease-review-accurate" },
      { label: "LeasePlain vs ChatGPT", href: "/resources/leaseplain-vs-chatgpt" },
    ] as NavLink[],
  },
  {
    heading: "Tenant Guides",
    hub: "/resources#tenant-guides",
    links: [
      { label: "First-Time Renter Guide", href: "/resources/first-time-renter-guide" },
      { label: "Student Lease Guide", href: "/resources/student-lease-guide" },
      { label: "Condo Lease Guide", href: "/resources/condo-lease-guide" },
      { label: "Apartment Lease Guide", href: "/resources/apartment-lease-guide" },
    ] as NavLink[],
  },
  {
    heading: "Landlord Guides",
    hub: "/resources/landlord-guides",
    links: [
      { label: "Landlord Lease Checklist", href: "/resources/landlord-lease-checklist" },
      { label: "Common Lease Mistakes", href: "/resources/landlord-lease-mistakes" },
      { label: "Should You Pay a Lawyer?", href: "/resources/should-you-pay-lawyer-review-lease" },
      { label: "Upload Lease for Review", href: "/resources/upload-lease-for-review" },
    ] as NavLink[],
  },
];

// Desktop Resources dropdown: 3 wider columns (groups stacked per column).
const RESOURCE_COLUMNS: number[][] = [[0, 1], [3, 2], [4]];

// ─── Shared styles ───────────────────────────────────────────────────────────

const TOP_LINK =
  "relative inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 rounded-md px-2 xl:px-2.5 h-9 text-sm font-medium transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";

function topState(active: boolean) {
  return active
    ? "text-ink after:absolute after:left-2 after:right-2 xl:after:left-2.5 xl:after:right-2.5 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-accent"
    : "text-muted";
}

const PANEL_HEADING = "block px-2 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-subtle";
const PANEL_LINK =
  "flex items-center min-h-8 px-2 py-1.5 rounded-lg text-sm leading-snug text-muted hover:text-ink hover:bg-surface-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";
const PANEL_HUB =
  "flex items-center gap-1 min-h-8 px-2 py-1.5 rounded-lg text-sm font-semibold text-ink hover:bg-surface-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";
const PANEL_FOOTER =
  "flex items-center justify-between gap-2 min-h-10 px-4 text-sm font-semibold text-ink hover:bg-surface-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent";

function PanelFooterLink({ href, label, close }: { href: string; label: string; close: () => void }) {
  return (
    <div className="mt-3 border-t border-line">
      <Link href={href} onClick={close} className={PANEL_FOOTER + " pt-1"}>
        {label}
        <ChevronRight className="w-4 h-4 text-accent" aria-hidden="true" />
      </Link>
    </div>
  );
}

// ─── Disclosure dropdown ─────────────────────────────────────────────────────
// Accessible disclosure pattern: a button with aria-expanded/aria-controls that
// reveals a panel of ordinary links (no role="menu"), so Tab order is natural.
// The panel is positioned against the centered header container (which is
// `relative`), and centered within it, so it can never clip past a viewport edge.

type MenuKey = "tools" | "rights" | "locations" | "resources" | "lawyers";

interface DisclosureProps {
  menuKey: MenuKey;
  label: string;
  isActive: boolean;
  open: boolean;
  onToggle: () => void;
  onClose: (returnFocus?: boolean) => void;
  panelId: string;
  /** "center" centers the panel in the header; "end" aligns a compact panel's right edge with its trigger. */
  align?: "center" | "end";
  panelClassName?: string;
  children: React.ReactNode;
}

function Disclosure({ menuKey, label, isActive, open, onToggle, onClose, panelId, align = "center", panelClassName, children }: DisclosureProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointer(e: MouseEvent | TouchEvent) {
      const target = e.target as Node;
      const panel = document.getElementById(panelId);
      if (wrapRef.current?.contains(target) || panel?.contains(target)) return;
      onClose(false);
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("touchstart", handlePointer);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("touchstart", handlePointer);
    };
  }, [open, onClose, panelId]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape" && open) {
      e.stopPropagation();
      onClose(true);
      buttonRef.current?.focus();
    }
  }

  return (
    <div ref={wrapRef} className={`flex items-center ${align === "end" ? "relative" : ""}`} onKeyDown={handleKeyDown} data-nav-menu={menuKey}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-current={isActive ? "page" : undefined}
        onClick={onToggle}
        className={`${TOP_LINK} ${topState(isActive || open)}`}
      >
        {label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-label={`${label} menu`}
        hidden={!open}
        className={`${
          align === "end" ? "absolute right-0" : "absolute left-1/2 -translate-x-1/2"
        } top-full mt-px z-50 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-surface shadow-xl ${panelClassName ?? "pt-4 pb-0"} overflow-hidden`}
      >
        {children}
      </div>
    </div>
  );
}

// ─── Dropdown panels ─────────────────────────────────────────────────────────

function ToolsPanel({ close }: { close: () => void }) {
  return (
    <div className="w-[640px] max-w-full">
      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 px-3">
        {NAV_TOOLS_FEATURED.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            onClick={close}
            className="flex flex-col justify-center min-h-12 px-3 py-1.5 rounded-lg hover:bg-surface-3 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="text-sm font-medium text-ink">{t.label}</span>
            <span className="text-xs text-subtle">{t.desc}</span>
          </Link>
        ))}
      </div>
      <PanelFooterLink href="/tools" label={`All ${NAV_TOOLS.length} Free Tools`} close={close} />
    </div>
  );
}

function Column({ heading, headingHref, hub, links, close, twoCol = false }: {
  heading: string;
  headingHref?: string;
  hub?: NavLink;
  links: NavLink[];
  close: () => void;
  twoCol?: boolean;
}) {
  return (
    <div className="min-w-0">
      {headingHref ? (
        <Link href={headingHref} onClick={close} className={PANEL_HEADING + " hover:text-ink transition-colors"}>
          {heading}
        </Link>
      ) : (
        <p className={PANEL_HEADING}>{heading}</p>
      )}
      {hub && (
        <Link href={hub.href} onClick={close} className={PANEL_HUB}>
          {hub.label}
          <ChevronRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
        </Link>
      )}
      <div className={twoCol ? "grid grid-cols-2 gap-x-2" : "flex flex-col"}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={close} className={PANEL_LINK}>
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function TenantRightsPanel({ close }: { close: () => void }) {
  return (
    <div className="w-[860px] max-w-full">
      <div className="grid grid-cols-[1.1fr_1fr_1.25fr_1.35fr] gap-x-4 px-3">
        <Column heading="Overview" links={NAV_TENANT_RIGHTS.hubs} close={close} />
        <div className="border-l border-line pl-4">
          <Column heading="Canada" links={NAV_TENANT_RIGHTS.canada} close={close} />
        </div>
        <div className="border-l border-line pl-4">
          <Column heading="Key Topics" links={NAV_TENANT_RIGHTS.topics} close={close} />
        </div>
        <div className="border-l border-line pl-4">
          <Column heading="Lease Clauses" hub={NAV_CLAUSES.hub} links={NAV_CLAUSES.links} close={close} />
        </div>
      </div>
      <PanelFooterLink href="/tenant-rights" label="All Tenant Rights" close={close} />
    </div>
  );
}

function LocationsPanel({ close }: { close: () => void }) {
  return (
    <div className="w-[720px] max-w-full">
      <div className="grid grid-cols-2 gap-x-4 px-3">
        <Column
          heading={NAV_LOCATIONS.canada.heading}
          headingHref={NAV_LOCATIONS.canada.hub.href}
          hub={NAV_LOCATIONS.canada.hub}
          links={NAV_LOCATIONS.canada.provinces}
          close={close}
        />
        <div className="border-l border-line pl-4">
          <Column
            heading={NAV_LOCATIONS.us.heading}
            headingHref={NAV_LOCATIONS.us.hub.href}
            hub={NAV_LOCATIONS.us.hub}
            links={NAV_LOCATIONS.us.states}
            close={close}
            twoCol
          />
          <p className={PANEL_HEADING + " mt-2"}>Compare by state</p>
          <div className="flex flex-col">
            {NAV_LOCATIONS.us.dataHubs.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} className={PANEL_LINK}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <PanelFooterLink href="/locations" label="All cities & locations" close={close} />
    </div>
  );
}

function LawyersPanel({ close, pathname }: { close: () => void; pathname: string }) {
  return (
    <div className="w-[360px] max-w-full px-2">
      <p className={PANEL_HEADING + " px-3"}>Get listed by country</p>
      <div className="flex flex-col gap-0.5">
        {NAV_LAWYERS.map((l) => {
          const active = pathname === l.href || pathname.startsWith(l.href + "/");
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col justify-center min-h-12 px-3 py-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                active ? "bg-surface-3" : "hover:bg-surface-3"
              }`}
            >
              <span className={`text-sm font-medium ${active ? "text-accent" : "text-ink"}`}>{l.label}</span>
              <span className="text-xs text-subtle">{l.desc}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function ResourcesPanel({ close }: { close: () => void }) {
  return (
    <div className="w-[780px] max-w-full">
      <div className="grid grid-cols-3 gap-x-4 px-3">
        {RESOURCE_COLUMNS.map((group, ci) => (
          <div key={ci} className={`flex flex-col gap-3 min-w-0 ${ci > 0 ? "border-l border-line pl-4" : ""}`}>
            {group.map((idx) => {
              const cat = NAV_RESOURCES[idx];
              return (
                <Column key={cat.heading} heading={cat.heading} headingHref={cat.hub} links={cat.links} close={close} />
              );
            })}
            {ci === RESOURCE_COLUMNS.length - 1 && (
              <div>
                <p className={PANEL_HEADING}>From the blog</p>
                <Link href="/blog" onClick={close} className={PANEL_HUB}>
                  Blog
                  <ChevronRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
      <PanelFooterLink href="/resources" label="All Resources" close={close} />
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
// client then loads once the browser is idle and swaps in the Account menu /
// Dashboard + Sign out for signed-in users, so it no longer sits in every
// page's first-load JS.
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
      <Link href="/login" className="text-sm font-medium text-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 px-1">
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
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const pathname = usePathname();
  const mobileBtnRef = useRef<HTMLButtonElement>(null);
  const idBase = useId();

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, []);

  const closeMenu = useCallback(() => setOpenMenu(null), []);

  // Close any open desktop dropdown (and the mobile menu) on route change.
  // Adjusting state during render when the route changes avoids an extra effect pass.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setExpanded(null);
  }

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
  const toggleMenu = (key: MenuKey) => setOpenMenu((v) => (v === key ? null : key));

  const p = pathname ?? "";
  const isAnalyzerActive = p === "/lease-analyzer" || p === "/upload" || p.startsWith("/analysis/");
  const isToolsActive = p.startsWith("/tools");
  const isRightsActive = p.startsWith("/tenant-rights") || p.startsWith("/lease-clause");
  const isLocationActive =
    p.startsWith("/canada") || p.startsWith("/united-states") || p === "/locations" || p.startsWith("/lease-review");
  const isResourcesActive = p.startsWith("/resources") || p.startsWith("/blog");
  const isLawyersActive = p.startsWith("/for-lawyers") || p.startsWith("/for-attorneys");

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

  const panelId = (k: MenuKey) => `${idBase}-nav-${k}`;

  return (
    <>
    <header className="sticky top-0 z-50 bg-surface/85 backdrop-blur-md border-b border-line">
      {/* `relative`: dropdown panels are positioned against this centered container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex items-center h-16 gap-4 xl:gap-6">

        {/* Logo */}
        <Link
          href="/"
          aria-label="LeasePlain home"
          className="flex items-center font-display font-bold text-xl tracking-tight select-none shrink-0 mr-auto xl:mr-0"
        >
          <span className="text-ink">Lease</span>
          <span className="text-accent">Plain</span>
          <span className="text-subtle font-normal text-sm ml-0.5">.com</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5 xl:gap-1 min-w-0">
          <Link
            href="/lease-analyzer"
            aria-current={isAnalyzerActive ? "page" : undefined}
            className={`${TOP_LINK} ${topState(isAnalyzerActive)}`}
          >
            Lease Analyzer
          </Link>

          <Disclosure menuKey="tools" label="Tools" isActive={isToolsActive} open={openMenu === "tools"} onToggle={() => toggleMenu("tools")} onClose={closeMenu} panelId={panelId("tools")}>
            <ToolsPanel close={closeMenu} />
          </Disclosure>

          <Disclosure menuKey="rights" label="Tenant Rights" isActive={isRightsActive} open={openMenu === "rights"} onToggle={() => toggleMenu("rights")} onClose={closeMenu} panelId={panelId("rights")}>
            <TenantRightsPanel close={closeMenu} />
          </Disclosure>

          <Disclosure menuKey="locations" label="Locations" isActive={isLocationActive} open={openMenu === "locations"} onToggle={() => toggleMenu("locations")} onClose={closeMenu} panelId={panelId("locations")}>
            <LocationsPanel close={closeMenu} />
          </Disclosure>

          <Disclosure menuKey="resources" label="Resources" isActive={isResourcesActive} open={openMenu === "resources"} onToggle={() => toggleMenu("resources")} onClose={closeMenu} panelId={panelId("resources")}>
            <ResourcesPanel close={closeMenu} />
          </Disclosure>

          <Disclosure
            menuKey="lawyers"
            label="For Lawyers"
            isActive={isLawyersActive}
            open={openMenu === "lawyers"}
            onToggle={() => toggleMenu("lawyers")}
            onClose={closeMenu}
            panelId={panelId("lawyers")}
            align="end"
            panelClassName="py-3"
          >
            <LawyersPanel close={closeMenu} pathname={p} />
          </Disclosure>
        </nav>

        {/* Desktop right */}
        <div className="hidden xl:flex items-center gap-2 shrink-0 ml-auto">
          <SiteSearch variant="icon" />
          <ThemeToggle />
          <NavAuthSlot variant="desktop" pathname={pathname} />
          <Link
            href="/upload"
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-accent text-accent-fg text-sm font-semibold px-3.5 h-9 rounded-lg hover:opacity-90 transition-opacity shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ml-1"
          >
            Check My Lease
          </Link>
        </div>

        {/* Compact controls (< 1280px): 1024–1279px also shows Log in + Check My Lease beside the menu button */}
        <div className="xl:hidden flex items-center gap-1 sm:gap-2 shrink-0">
          <SiteSearch variant="icon" />
          <ThemeToggle />
          <div className="hidden lg:flex items-center gap-3 ml-1">
            <NavAuthSlot variant="desktop" pathname={pathname} />
            <Link
              href="/upload"
              className="inline-flex items-center whitespace-nowrap shrink-0 bg-accent text-accent-fg text-sm font-semibold px-3.5 h-9 rounded-lg hover:opacity-90 transition-opacity shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Check My Lease
            </Link>
          </div>
          <button
            ref={mobileBtnRef}
            type="button"
            className="p-2 text-muted hover:text-ink rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

            <div>
              <button
                type="button"
                onClick={() => toggle("lawyers")}
                aria-expanded={expanded === "lawyers"}
                className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-slate-50 ${
                  isLawyersActive ? "text-ink" : "text-slate-700"
                }`}
              >
                For Lawyers
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${expanded === "lawyers" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {expanded === "lawyers" && (
                <div className="ml-3 pl-3 border-l-2 border-slate-100 mt-1 mb-2 flex flex-col gap-0.5">
                  {NAV_LAWYERS.map((l) => {
                    const active = p === l.href || p.startsWith(l.href + "/");
                    return (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={closeMobile}
                        aria-current={active ? "page" : undefined}
                        className={`flex flex-col justify-center min-h-11 py-2 px-2 rounded-md hover:bg-slate-50 ${
                          active ? "bg-slate-50" : ""
                        }`}
                      >
                        <span className={`text-sm font-medium ${active ? "text-accent" : "text-ink"}`}>{l.label}</span>
                        <span className="text-xs text-subtle">{l.desc}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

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
    <SmbBanner />
    </>
  );
}
