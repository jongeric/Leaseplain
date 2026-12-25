"use client";

// Signed-in vs signed-out links for the navbar. Kept out of Navbar.tsx so the
// auth client (better-auth) and its /api/auth/get-session request are only
// loaded after the page is interactive. See NavAuthSlot in Navbar.tsx.

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";

export default function NavAuth({
  variant,
  pathname,
  closeMobile,
}: {
  variant: "desktop" | "mobile";
  pathname: string | null;
  closeMobile?: () => void;
}) {
  const { data: session } = useSession();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const user = session?.user;

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    setOpen(false);
    try {
      await signOut();
      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  // Close the Account dropdown on route change (state adjusted during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    function onPointer(e: MouseEvent | TouchEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (variant === "desktop") {
    if (!user) {
      return (
        <Link
          href="/login"
          className="text-sm font-medium whitespace-nowrap shrink-0 text-muted hover:text-ink transition-colors px-1"
        >
          Log in
        </Link>
      );
    }
    const initial = (user.name?.trim()?.[0] || user.email?.trim()?.[0] || "A").toUpperCase();
    const onDashboard = pathname === "/dashboard";
    return (
      <div ref={wrapRef} className="relative shrink-0">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Account menu"
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex items-center gap-1 h-9 pl-1 pr-1.5 rounded-lg border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            open || onDashboard ? "border-line bg-surface-3 text-ink" : "border-line text-muted hover:text-ink hover:bg-surface-3"
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand text-brand-fg text-xs font-semibold"
          >
            {initial}
          </span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <div
          id={panelId}
          role="region"
          aria-label="Account"
          hidden={!open}
          className="absolute right-0 top-full mt-2 z-50 w-52 rounded-xl border border-line bg-surface shadow-xl p-1.5"
        >
          {user.name && (
            <p className="px-2.5 pt-1.5 pb-2 text-xs text-subtle truncate border-b border-line mb-1">{user.name}</p>
          )}
          <Link
            href="/dashboard"
            onClick={close}
            aria-current={onDashboard ? "page" : undefined}
            className="flex items-center gap-2 min-h-9 px-2.5 py-2 rounded-lg text-sm font-medium text-ink hover:bg-surface-3 transition-colors"
          >
            <LayoutDashboard className="w-4 h-4 text-muted" aria-hidden="true" />
            Dashboard
          </Link>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 min-h-9 px-2.5 py-2 rounded-lg text-sm font-medium text-ink hover:bg-surface-3 transition-colors text-left"
          >
            <LogOut className="w-4 h-4 text-muted" aria-hidden="true" />
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    );
  }
  return (
    <>
    {user ? (
      <>
        <Link href="/dashboard" onClick={() => closeMobile?.()} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
          <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
          Dashboard
        </Link>
        <button
          type="button"
          onClick={() => { closeMobile?.(); handleSignOut(); }}
          className="text-left py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          Sign out
        </button>
      </>
    ) : (
      <Link href="/login" onClick={() => closeMobile?.()} className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
        Log in
      </Link>
    )}
      </>
  );
}
