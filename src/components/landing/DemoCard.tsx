export function DemoCard() {
  const idea = {
    title: "Dependency Health Dashboard",
    description:
      "A developer tool that scans your project's package.json and surfaces outdated dependencies, security vulnerabilities, and migration complexity scores — all in a clean web UI.",
    audience: "Full-stack developers managing medium-to-large Node.js projects",
    stack: ["Next.js", "PostgreSQL", "REST API", "OAuth"],
    features: [
      "GitHub OAuth login to scan repos directly from your account",
      "Dependency tree visualization with interactive D3.js graph",
      "CVE vulnerability lookup via the OSV (Open Source Vulnerabilities) API",
      "Upgrade complexity scoring based on semver diff analysis",
      "Email digest for weekly dependency health reports",
      "One-click PR generation to bump safe minor/patch versions",
    ],
  };

  return (
    <section className="py-24 px-6 bg-[#f6f5f4] dark:bg-[#202020] border-y border-black/10 dark:border-white/10">
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[48px] font-bold text-notion-black dark:text-white/90 leading-[1.00] tracking-[-1.5px] mb-4">
            See a real generated idea
          </h2>
          <p className="text-[18px] text-notion-gray-500 dark:text-white/55 font-medium leading-[1.40]">
            Generated for a mid-level developer using Next.js + PostgreSQL
          </p>
        </div>

        {/* The card */}
        <div className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-8 shadow-[var(--shadow-notion-card)] relative">
          {/* "Example" badge */}
          <span className="absolute top-5 right-5 text-[11px] font-semibold px-2 py-0.5 bg-notion-badge-bg dark:bg-notion-badge-text/20 text-notion-badge-text rounded-full tracking-[0.125px]">
            Example
          </span>

          <div className="space-y-5">
            {/* Title & description */}
            <div>
              <h3 className="text-[26px] font-bold text-notion-black dark:text-white/90 leading-[1.23] tracking-[-0.625px] mb-2">
                {idea.title}
              </h3>
              <p className="text-[16px] text-notion-gray-500 dark:text-white/60 leading-[1.5]">
                {idea.description}
              </p>
            </div>

            {/* Audience */}
            <div>
              <span className="text-[14px] font-semibold text-notion-black dark:text-white/90">Target Audience: </span>
              <span className="text-[14px] text-notion-gray-500 dark:text-white/60">{idea.audience}</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {idea.stack.map((tag) => (
                <span
                  key={tag}
                  className="text-[12px] font-semibold px-2 py-1 bg-notion-badge-bg dark:bg-notion-badge-text/20 border border-notion-badge-text/10 dark:border-transparent rounded-full text-notion-badge-text tracking-[0.125px]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Features */}
            <div className="pt-5 border-t border-black/10 dark:border-white/10">
              <h4 className="text-[16px] text-notion-black dark:text-white/90 font-bold mb-3 flex items-center gap-2">
                <span className="text-notion-blue">✦</span>
                Core Features & Milestones
              </h4>
              <ul className="space-y-2">
                {idea.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[15px] text-notion-gray-500 dark:text-white/60 leading-relaxed">
                    <span className="text-notion-blue font-bold mt-0.5 shrink-0">{i + 1}.</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="#generator"
            className="inline-block bg-notion-blue text-white font-semibold text-[15px] px-6 py-3 rounded-[4px] hover:bg-notion-blue-hover active:scale-[0.98] transition-all shadow-sm"
          >
            Try it yourself — generate your own idea →
          </a>
        </div>
      </div>
    </section>
  );
}
