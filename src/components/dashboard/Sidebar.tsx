"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  LayoutDashboard,
  Lightbulb,
  BookMarked,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Lightbulb, label: "Generate Idea", href: "/dashboard/generate" },
  { icon: BookMarked, label: "Library", href: "/dashboard/library" },
  { icon: User, label: "Profile", href: "/dashboard/profile" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();

  const initials = session?.user?.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "??";

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <aside
      className={`hidden md:flex flex-col h-full bg-[#f6f5f4] dark:bg-[#202020] border-r border-black/10 dark:border-white/10 transition-all duration-300 ease-in-out shrink-0 ${
        collapsed ? "w-[64px]" : "w-[240px]"
      }`}
    >
      {/* Brand + collapse toggle */}
      <div className={`flex items-center h-14 px-4 border-b border-black/10 dark:border-white/10 ${collapsed ? "justify-center" : "justify-between"}`}>
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-notion-blue rounded-sm flex items-center justify-center text-white font-bold text-sm leading-none">
              I
            </div>
            <span className="font-semibold text-notion-black dark:text-white/90 text-[15px]">
              Ignite
            </span>
          </Link>
        )}
        {collapsed && (
          <Link href="/">
            <div className="w-7 h-7 bg-notion-blue rounded-sm flex items-center justify-center text-white font-bold text-sm leading-none">
              I
            </div>
          </Link>
        )}
        <button
          onClick={onToggle}
          className={`p-1.5 rounded-[4px] text-notion-gray-300 dark:text-white/30 hover:text-notion-black dark:hover:text-white/80 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${collapsed ? "hidden" : ""}`}
          aria-label="Collapse sidebar"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Collapsed expand button */}
      {collapsed && (
        <button
          onClick={onToggle}
          className="mt-2 mx-auto p-1.5 rounded-[4px] text-notion-gray-300 dark:text-white/30 hover:text-notion-black dark:hover:text-white/80 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          aria-label="Expand sidebar"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ icon: Icon, label, href }) => (
          <Link
            key={href}
            href={href}
            title={collapsed ? label : undefined}
            className={`flex items-center gap-3 px-3 py-2 rounded-[6px] text-[14px] font-medium transition-colors group ${
              isActive(href)
                ? "bg-notion-blue text-white"
                : "text-notion-gray-500 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10 hover:text-notion-black dark:hover:text-white/90"
            } ${collapsed ? "justify-center" : ""}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </Link>
        ))}
      </nav>

      {/* Bottom: user + sign out */}
      <div className="border-t border-black/10 dark:border-white/10 p-3 space-y-1">
        {/* User info */}
        {!collapsed && session && (
          <div className="flex items-center gap-2.5 px-2 py-2 mb-1">
            <div className="w-7 h-7 rounded-full bg-notion-blue text-white flex items-center justify-center text-[11px] font-bold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-notion-black dark:text-white/90 truncate">
                {session.user.name || "Developer"}
              </p>
              <p className="text-[11px] text-notion-gray-300 dark:text-white/30 truncate">
                {session.user.email}
              </p>
            </div>
          </div>
        )}

        {/* Sign out */}
        <button
          onClick={() => authClient.signOut({ fetchOptions: { onSuccess: () => { window.location.href = "/"; } } })}
          title={collapsed ? "Sign Out" : undefined}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-[6px] text-[14px] font-medium text-notion-gray-500 dark:text-white/50 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors ${collapsed ? "justify-center" : ""}`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}

// Export nav items for the mobile drawer to reuse
export { NAV_ITEMS };
