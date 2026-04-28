"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/auth");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-notion-white dark:bg-[#191919]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 bg-notion-blue rounded-sm flex items-center justify-center text-white font-bold text-lg animate-pulse">
            I
          </div>
          <p className="text-[14px] text-notion-gray-300 dark:text-white/30 font-medium">Loading…</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null; // Redirect in progress
  }

  return <DashboardShell>{children}</DashboardShell>;
}
