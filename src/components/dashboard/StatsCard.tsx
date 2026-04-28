interface StatsCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ReactNode;
  accent?: boolean;
}

export function StatsCard({ label, value, sub, icon, accent }: StatsCardProps) {
  return (
    <div
      className={`rounded-xl border p-6 flex flex-col gap-4 ${
        accent
          ? "bg-notion-blue border-notion-blue text-white"
          : "bg-notion-white dark:bg-[#252525] border-black/10 dark:border-white/10 shadow-[var(--shadow-notion-card)]"
      }`}
    >
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${accent ? "bg-white/20" : "bg-notion-badge-bg dark:bg-notion-badge-text/20"}`}>
        <span className={accent ? "text-white" : "text-notion-blue"}>{icon}</span>
      </div>
      <div>
        <p className={`text-[32px] font-bold leading-none tracking-[-1px] mb-1 ${accent ? "text-white" : "text-notion-black dark:text-white/90"}`}>
          {value}
        </p>
        <p className={`text-[13px] font-semibold ${accent ? "text-white/80" : "text-notion-gray-500 dark:text-white/50"}`}>{label}</p>
        {sub && (
          <p className={`text-[12px] mt-1 ${accent ? "text-white/60" : "text-notion-gray-300 dark:text-white/30"}`}>{sub}</p>
        )}
      </div>
    </div>
  );
}
