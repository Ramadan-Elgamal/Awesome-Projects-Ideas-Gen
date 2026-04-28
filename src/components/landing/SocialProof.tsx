export function SocialProof() {
  const stacks = [
    "React", "Next.js", "Python", "Rust", "Go", "TypeScript", "Flutter", "Web3", "Node.js", "Svelte",
  ];

  const stats = [
    { value: "12,000+", label: "ideas generated" },
    { value: "4.9 ★", label: "average rating" },
    { value: "Open Source", label: "on GitHub" },
  ];

  return (
    <section className="border-y border-black/10 dark:border-white/10 bg-[#f6f5f4] dark:bg-[#202020] py-8 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 mb-8">
          {stats.map((s) => (
            <div key={s.value} className="flex items-baseline gap-2">
              <span className="text-[22px] font-bold text-notion-black dark:text-white/90 tracking-[-0.25px]">
                {s.value}
              </span>
              <span className="text-[14px] text-notion-gray-500 dark:text-white/50 font-normal">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-black/10 dark:border-white/10 mb-6" />

        {/* Stack trust bar */}
        <p className="text-center text-[12px] font-semibold text-notion-gray-300 dark:text-white/30 tracking-[0.125px] uppercase mb-4">
          Works with any stack
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {stacks.map((name) => (
            <span
              key={name}
              className="text-[14px] font-medium text-notion-gray-500 dark:text-white/50"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
