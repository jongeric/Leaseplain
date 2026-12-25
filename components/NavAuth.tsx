"use client";

// Signed-in vs signed-out links for the navbar. Kept out of Navbar.tsx so the
// auth client (better-auth) and its /api/auth/get-session request are only
// loaded after the page is interactive. See NavAuthSlot in Navbar.tsx.

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, LayoutDashboard } from "lucide-react";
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
  const user = session?.user;

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  if (variant === "desktop") {
    return (
      <>
    {user ? (
      <>
        <Link
          href="/dashboard"
          className={`text-sm font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors hover:text-ink ${
            pathname === "/dashboard" ? "text-brand dark:text-accent" : "text-muted"
          }`}
        >
          <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
          Dashboard
        </Link>
        <button
          type="button"
          disabled={signingOut}
          onClick={handleSignOut}
          className="text-sm font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 text-muted hover:text-ink transition-colors"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          Sign out
        </button>
      </>
    ) : (
      <Link
        href="/login"
        className="text-sm font-medium whitespace-nowrap shrink-0 text-muted hover:text-ink transition-colors"
      >
        Log in
      </Link>
    )}
        </>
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
