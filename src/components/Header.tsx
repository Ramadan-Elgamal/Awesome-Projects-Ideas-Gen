"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export function Header() {
  const { data: session, isPending } = authClient.useSession();

  return (
    <header className="border-b border-white/10 sticky top-0 z-50 bg-[#0D0D12]/80 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#00F0FF] rounded-sm rotate-45"></div>
          <span className="font-bold tracking-tight text-lg">Ignite</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-[#8A8A93]">
          <Link href="/library" className="hover:text-[#EDEDED] transition-colors">Library</Link>
          <Link href="/community" className="hover:text-[#EDEDED] transition-colors">Community</Link>
          
          {isPending ? (
            <div className="w-16 h-5 animate-pulse bg-white/5 rounded"></div>
          ) : session ? (
            <div className="flex items-center gap-4">
              <span className="text-[#EDEDED]">{session.user.name || session.user.email}</span>
              <button 
                onClick={() => authClient.signOut()} 
                className="hover:text-[#00F0FF] transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link href="/auth" className="hover:text-[#EDEDED] transition-colors">Sign In</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
