export function ProblemSolution() {
  const problems = [
    "Todo app",
    "Weather app",
    "Generic blog engine",
    "Another e-commerce clone",
    "CRUD app with no purpose",
  ];

  const solutions = [
    "A CLI that detects monorepo dependency drift",
    "An AI-powered PR reviewer for solo devs",
    "A self-hosted uptime monitor with Slack alerts",
    "A developer portfolio diff tool",
    "A smart bookmark manager with tagging AI",
  ];

  return (
    <section className="py-24 px-6 bg-notion-white dark:bg-[#191919]">
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <h2 className="text-[48px] font-bold text-notion-black dark:text-white/90 leading-[1.00] tracking-[-1.5px] mb-4">
            The problem with "project idea" lists
          </h2>
          <p className="text-[20px] text-notion-gray-500 dark:text-white/55 font-medium leading-[1.40] tracking-[-0.125px] max-w-xl mx-auto">
            You&apos;ve seen them before. The same tired suggestions recycled for years.
          </p>
        </div>

        {/* Split comparison */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Problem side */}
          <div className="bg-[#f6f5f4] dark:bg-[#202020] border border-black/10 dark:border-white/10 rounded-xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-500 text-[14px] font-bold">✕</span>
              <h3 className="text-[18px] font-bold text-notion-black dark:text-white/90 tracking-[-0.25px]">
                What every list gives you
              </h3>
            </div>
            <ul className="space-y-3">
              {problems.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-notion-gray-500 dark:text-white/50">
                  <span className="text-red-400 dark:text-red-500 text-[18px] leading-none">—</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-notion-gray-300 dark:text-white/30 italic">
              &ldquo;I want to code, but I don&apos;t know what to build.&rdquo; Every developer knows this feeling.
            </p>
          </div>

          {/* Solution side */}
          <div className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-8 shadow-[var(--shadow-notion-card)]">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 text-[14px] font-bold">✓</span>
              <h3 className="text-[18px] font-bold text-notion-black dark:text-white/90 tracking-[-0.25px]">
                What Ignite generates
              </h3>
            </div>
            <ul className="space-y-3">
              {solutions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-notion-black dark:text-white/80">
                  <span className="text-notion-blue mt-0.5 text-[18px] leading-none">✦</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-notion-gray-500 dark:text-white/50">
              Specific. Non-generic. Matched to your stack and skill level.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
