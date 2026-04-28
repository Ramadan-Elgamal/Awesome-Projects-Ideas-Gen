"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LayoutDashboard } from "lucide-react";

export function Header() {
  const { data: session, isPending } = authClient.useSession();

  const initials = session?.user?.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : session?.user?.email?.[0]?.toUpperCase() ?? "?";

  return (
    <header className="border-b border-black/10 dark:border-white/10 sticky top-0 z-50 bg-notion-white dark:bg-[#191919]">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-[33px] h-[34px] bg-notion-blue rounded-sm flex items-center justify-center text-white font-bold text-lg leading-none">
            I
          </div>
          <span className="font-semibold text-notion-black dark:text-white/90 text-[15px]">
            Ignite
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-5 text-[15px] font-medium">
          <Link
            href="/community"
            className="hidden sm:block text-notion-black dark:text-white/90 hover:text-notion-blue transition-colors"
          >
            Community
          </Link>

          <ThemeToggle />

          {/* Auth area */}
          {isPending ? (
            /* Loading skeleton */
            <div className="w-8 h-8 rounded-full bg-black/10 dark:bg-white/10 animate-pulse" />
          ) : session ? (
            /* Logged-in: Dashboard link + avatar */
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="hidden sm:flex items-center gap-1.5 text-[14px] font-semibold text-notion-black dark:text-white/90 hover:text-notion-blue transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                href="/dashboard"
                title={session.user.name || session.user.email}
                className="w-8 h-8 rounded-full bg-notion-blue text-white flex items-center justify-center text-[12px] font-bold hover:opacity-85 transition-opacity shrink-0"
              >
                {initials}
              </Link>
            </div>
          ) : (
            /* Logged-out: Sign In button */
            <Link
              href="/auth"
              className="bg-notion-blue text-white text-[14px] font-semibold px-4 py-2 rounded-[4px] hover:bg-notion-blue-hover active:scale-95 transition-all shadow-sm"
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
