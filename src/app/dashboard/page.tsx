import Link from "next/link";
import { getSavedIdeas } from "@/actions/libraryActions";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Lightbulb, BookMarked, Sparkles, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const { data: ideas = [] } = await getSavedIdeas();

  const name = session?.user?.name?.split(" ")[0] || "Developer";
  const totalSaved = ideas.length;

  // Ideas saved this month
  const thisMonth = ideas.filter((idea: any) => {
    const created = new Date(idea.createdAt);
    const now = new Date();
    return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
  }).length;

  const recentIdeas = ideas.slice(0, 3) as any[];

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-[32px] font-bold text-notion-black dark:text-white/90 tracking-[-1px] mb-1">
          {greeting}, {name} ✦
        </h1>
        <p className="text-[16px] text-notion-gray-500 dark:text-white/50 font-normal">
          Here&apos;s what&apos;s happening with your ideas.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard
          label="Saved Ideas"
          value={totalSaved}
          sub="In your library"
          icon={<BookMarked className="w-4 h-4" />}
          accent
        />
        <StatsCard
          label="This Month"
          value={thisMonth}
          sub="Ideas saved"
          icon={<TrendingUp className="w-4 h-4" />}
        />
        <StatsCard
          label="Generators"
          value="∞"
          sub="Free generations"
          icon={<Lightbulb className="w-4 h-4" />}
        />
        <StatsCard
          label="Plan"
          value="Free"
          sub="Upgrade to Builder"
          icon={<Sparkles className="w-4 h-4" />}
        />
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/dashboard/generate"
          className="inline-flex items-center gap-2 bg-notion-blue text-white font-semibold text-[14px] px-5 py-2.5 rounded-[6px] hover:bg-notion-blue-hover active:scale-[0.98] transition-all shadow-sm"
        >
          <Lightbulb className="w-4 h-4" />
          Generate New Idea
        </Link>
        <Link
          href="/dashboard/library"
          className="inline-flex items-center gap-2 bg-[#f6f5f4] dark:bg-[#252525] text-notion-black dark:text-white/90 font-semibold text-[14px] px-5 py-2.5 rounded-[6px] border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <BookMarked className="w-4 h-4" />
          View Library
        </Link>
      </div>

      {/* Recent ideas */}
      <div>
        <h2 className="text-[20px] font-bold text-notion-black dark:text-white/90 tracking-[-0.25px] mb-4">
          Recent Ideas
        </h2>
        {recentIdeas.length === 0 ? (
          <div className="bg-[#f6f5f4] dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-8 text-center">
            <p className="text-[15px] text-notion-gray-500 dark:text-white/50 mb-4">
              Your library is empty. Generate your first idea!
            </p>
            <Link
              href="/dashboard/generate"
              className="inline-block bg-notion-blue text-white font-semibold text-[14px] px-5 py-2.5 rounded-[6px] hover:bg-notion-blue-hover transition-colors"
            >
              Generate Idea →
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentIdeas.map((idea: any) => (
              <div
                key={idea.id}
                className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 shadow-[var(--shadow-notion-card)] flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-notion-black dark:text-white/90 truncate mb-1">
                    {idea.title}
                  </p>
                  <p className="text-[12px] text-notion-gray-300 dark:text-white/35 font-medium truncate">
                    {idea.tags}
                  </p>
                </div>
                <Link
                  href="/dashboard/library"
                  className="shrink-0 text-[13px] text-notion-blue font-semibold hover:underline"
                >
                  View →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
