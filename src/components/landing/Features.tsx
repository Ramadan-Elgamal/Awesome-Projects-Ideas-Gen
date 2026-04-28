const features = [
  {
    badge: "Stack-Aware",
    headline: "Ideas matched to your exact tech stack",
    body: "Ignite doesn't generate generic concepts. Every idea is filtered through your stack so the recommended architecture, libraries, and complexity all make sense for what you actually know and want to learn.",
    bullets: [
      "Supports any language or framework",
      "Skill level adjusts complexity automatically",
      "Architecture recommendations included",
    ],
    visual: {
      type: "form",
      inputs: ["React + TypeScript + Supabase", "Intermediate", "Auth & real-time"],
    },
    flip: false,
  },
  {
    badge: "More Details",
    headline: "Expand any idea into a feature roadmap instantly",
    body: "One click. The AI expands your idea into 6–10 core features and development milestones. No fluff — just what you need to start scoping the work and know where to begin.",
    bullets: [
      "6–10 concrete feature milestones",
      "Ordered from MVP to advanced",
      "Copy-paste ready for your planning docs",
    ],
    visual: {
      type: "features",
      items: [
        "GitHub OAuth login + repo scanning",
        "Dependency tree visualization (D3.js)",
        "CVE vulnerability lookup via OSV API",
        "Weekly health digest emails",
      ],
    },
    flip: true,
  },
  {
    badge: "Library",
    headline: "Save and organize your best ideas",
    body: "Every idea you love gets saved to your personal library. Browse, revisit, and pick up where you left off whenever inspiration strikes — your ideas are always waiting for you.",
    bullets: [
      "Organized card grid view",
      "Stack tags and filtering",
      "Instant access from any device",
    ],
    visual: {
      type: "library",
      cards: [
        { title: "Dependency Health Dashboard", stack: "Next.js · PostgreSQL" },
        { title: "AI PR Reviewer Bot", stack: "Python · GitHub API" },
        { title: "Monorepo Drift Detector CLI", stack: "Rust · Node.js" },
      ],
    },
    flip: false,
  },
];

function FormVisual({ inputs }: { inputs: string[] }) {
  const labels = ["Tech Stack", "Skill Level", "Focus / Interests"];
  return (
    <div className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-6 shadow-[var(--shadow-notion-card)]">
      <div className="space-y-4">
        {labels.map((label, i) => (
          <div key={label}>
            <p className="text-[12px] font-semibold text-notion-gray-500 dark:text-white/50 mb-1">{label}</p>
            <div className="w-full bg-[#f6f5f4] dark:bg-[#191919] border border-black/10 dark:border-white/10 rounded-[4px] px-3 py-2 text-[14px] text-notion-black dark:text-white/80">
              {inputs[i]}
            </div>
          </div>
        ))}
        <div className="w-full bg-notion-blue text-white text-center py-2 rounded-[4px] text-[14px] font-semibold mt-2">
          Generate Idea →
        </div>
      </div>
    </div>
  );
}

function FeaturesVisual({ items }: { items: string[] }) {
  return (
    <div className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-6 shadow-[var(--shadow-notion-card)]">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-notion-blue text-[14px]">✦</span>
        <p className="text-[15px] font-bold text-notion-black dark:text-white/90">Core Features & Milestones</p>
      </div>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-[14px] text-notion-gray-500 dark:text-white/60">
            <span className="text-notion-blue mt-0.5 font-bold">{i + 1}.</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LibraryVisual({ cards }: { cards: { title: string; stack: string }[] }) {
  return (
    <div className="space-y-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 shadow-[var(--shadow-notion-card)] flex items-center justify-between"
        >
          <div>
            <p className="text-[15px] font-bold text-notion-black dark:text-white/90 mb-1">{card.title}</p>
            <p className="text-[12px] text-notion-gray-300 dark:text-white/35 font-medium">{card.stack}</p>
          </div>
          <span className="text-notion-gray-300 dark:text-white/30 text-[18px]">→</span>
        </div>
      ))}
    </div>
  );
}

export function Features() {
  return (
    <section className="bg-notion-white dark:bg-[#191919]">
      {features.map((f, idx) => (
        <div
          key={f.badge}
          className={`py-24 px-6 ${idx % 2 === 1 ? "bg-[#f6f5f4] dark:bg-[#202020]" : ""}`}
        >
          <div className="max-w-5xl mx-auto">
            <div className={`grid md:grid-cols-2 gap-16 items-center ${f.flip ? "md:[&>*:first-child]:order-2" : ""}`}>
              {/* Text column */}
              <div>
                <span className="inline-block px-2.5 py-1 bg-notion-badge-bg dark:bg-notion-badge-text/20 text-notion-badge-text rounded-full text-[12px] font-semibold tracking-[0.125px] mb-5">
                  {f.badge}
                </span>
                <h2 className="text-[40px] font-bold text-notion-black dark:text-white/90 leading-[1.15] tracking-[-1.5px] mb-5">
                  {f.headline}
                </h2>
                <p className="text-[18px] text-notion-gray-500 dark:text-white/55 leading-[1.55] mb-7 font-normal">
                  {f.body}
                </p>
                <ul className="space-y-3">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-[15px] text-notion-black dark:text-white/80 font-medium">
                      <span className="w-5 h-5 rounded-full bg-notion-badge-bg dark:bg-notion-badge-text/20 flex items-center justify-center text-notion-blue text-[10px] font-bold shrink-0">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual column */}
              <div>
                {f.visual.type === "form" && <FormVisual inputs={f.visual.inputs!} />}
                {f.visual.type === "features" && <FeaturesVisual items={f.visual.items!} />}
                {f.visual.type === "library" && <LibraryVisual cards={f.visual.cards!} />}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
