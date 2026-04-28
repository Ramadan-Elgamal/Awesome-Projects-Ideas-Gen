export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "🛠",
      title: "Describe your context",
      body: "Enter the technologies you're using or want to learn — React, Python, Rust, anything. Add your skill level and what you want to focus on.",
    },
    {
      number: "02",
      icon: "✦",
      title: "AI generates your idea",
      body: 'Not "build a todo app." More like "a CLI tool that detects dependency version drift across a monorepo." Sharp and specific, every time.',
    },
    {
      number: "03",
      icon: "📌",
      title: "Expand and save it",
      body: 'Hit "More Details" to get core features and milestones. Save the idea to your library. Come back when you\'re ready to build.',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 px-6 bg-[#f6f5f4] dark:bg-[#202020] border-y border-black/10 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-[48px] font-bold text-notion-black dark:text-white/90 leading-[1.00] tracking-[-1.5px] mb-4">
            From idea to blueprint in 30 seconds
          </h2>
          <p className="text-[20px] text-notion-gray-500 dark:text-white/55 font-medium leading-[1.40] tracking-[-0.125px] max-w-xl mx-auto">
            Three steps. No fluff.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {/* Arrow connector (not last) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 right-0 translate-x-1/2 z-10 text-notion-gray-300 dark:text-white/20 text-[20px]">
                  →
                </div>
              )}
              <div className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-8 shadow-[var(--shadow-notion-card)] h-full">
                {/* Step number (decorative) */}
                <div className="text-[64px] font-bold text-black/5 dark:text-white/5 leading-none mb-2 -ml-2 select-none">
                  {step.number}
                </div>
                {/* Icon */}
                <div className="text-[32px] mb-4 -mt-10">{step.icon}</div>
                <h3 className="text-[22px] font-bold text-notion-black dark:text-white/90 tracking-[-0.25px] mb-3">
                  {step.title}
                </h3>
                <p className="text-[16px] text-notion-gray-500 dark:text-white/55 leading-[1.50] font-normal">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
