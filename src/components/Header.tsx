"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const { data: session, isPending } = authClient.useSession();

  return (
    <header className="border-b border-black/10 dark:border-white/10 sticky top-0 z-50 bg-notion-white dark:bg-[#191919]">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-[33px] h-[34px] bg-notion-blue rounded-sm flex items-center justify-center text-white font-bold text-lg leading-none">I</div>
          <span className="font-semibold text-notion-black dark:text-white/90 text-[15px]">Ignite</span>
        </Link>
        <nav className="flex items-center gap-6 text-[15px] font-medium text-notion-black dark:text-white/90">
          <Link href="/library" className="hover:text-notion-blue hover:underline underline-offset-4 decoration-2 transition-colors">Library</Link>
          <Link href="/community" className="hover:text-notion-blue hover:underline underline-offset-4 decoration-2 transition-colors">Community</Link>
          <ThemeToggle />
          
          {isPending ? (
            <div className="w-16 h-5 animate-pulse bg-notion-gray-300/20 rounded"></div>
          ) : session ? (
            <div className="flex items-center gap-4">
              <span className="text-notion-gray-500 font-normal">{session.user.name || session.user.email}</span>
              <button 
                onClick={() => authClient.signOut()} 
                className="hover:text-notion-blue hover:underline underline-offset-4 decoration-2 transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link href="/auth" className="bg-notion-blue text-white px-4 py-2 rounded-[4px] hover:bg-notion-blue-hover active:scale-95 transition-all shadow-sm">
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
