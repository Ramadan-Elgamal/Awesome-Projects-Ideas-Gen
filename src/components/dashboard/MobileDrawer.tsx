"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { X, LogOut } from "lucide-react";
import { NAV_ITEMS } from "./Sidebar";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();

  const initials = session?.user?.name
    ? session.user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??";

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer panel */}
      <div
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-[280px] flex flex-col bg-[#f6f5f4] dark:bg-[#202020] border-r border-black/10 dark:border-white/10 shadow-[var(--shadow-notion-deep)] transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-14 px-4 border-b border-black/10 dark:border-white/10">
          <Link href="/" onClick={onClose} className="flex items-center gap-2">
            <div className="w-7 h-7 bg-notion-blue rounded-sm flex items-center justify-center text-white font-bold text-sm">
              I
            </div>
            <span className="font-semibold text-notion-black dark:text-white/90 text-[15px]">Ignite</span>
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] text-notion-gray-300 dark:text-white/30 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ icon: Icon, label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-[15px] font-medium transition-colors ${
                isActive(href)
                  ? "bg-notion-blue text-white"
                  : "text-notion-gray-500 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10 hover:text-notion-black dark:hover:text-white/90"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-black/10 dark:border-white/10 p-3 space-y-1">
          {session && (
            <div className="flex items-center gap-2.5 px-3 py-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-notion-blue text-white flex items-center justify-center text-[12px] font-bold shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-notion-black dark:text-white/90 truncate">
                  {session.user.name || "Developer"}
                </p>
                <p className="text-[12px] text-notion-gray-300 dark:text-white/30 truncate">
                  {session.user.email}
                </p>
              </div>
            </div>
          )}
          <button
            onClick={() => {
              authClient.signOut({ fetchOptions: { onSuccess: () => { window.location.href = "/"; } } });
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-[15px] font-medium text-notion-gray-500 dark:text-white/50 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
}
