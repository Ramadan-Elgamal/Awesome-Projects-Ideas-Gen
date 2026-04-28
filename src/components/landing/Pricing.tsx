import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "Free",
    priceSub: "forever",
    description: "Everything you need to find your next project idea.",
    features: [
      { text: "10 idea generations per day", included: true },
      { text: "3 saved ideas in library", included: true },
      { text: "More Details expansion", included: true },
      { text: "Community gallery access", included: true },
      { text: "Unlimited library saves", included: false },
      { text: "Kanban project board", included: false },
    ],
    cta: "Get started free",
    ctaHref: "/auth",
    highlight: false,
  },
  {
    name: "Builder",
    price: "$7",
    priceSub: "/ month",
    description: "For developers who are serious about building.",
    badge: "Most Popular",
    features: [
      { text: "Unlimited generations", included: true },
      { text: "Unlimited library saves", included: true },
      { text: "Priority AI (faster responses)", included: true },
      { text: "Community gallery access", included: true },
      { text: "Kanban project board", included: true, soon: true },
      { text: "Boilerplate export (.zip)", included: true, soon: true },
    ],
    cta: "Upgrade to Builder",
    ctaHref: "/auth",
    highlight: true,
  },
];

export function Pricing() {
  return (
    <section className="py-24 px-6 bg-notion-white dark:bg-[#191919]">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-[48px] font-bold text-notion-black dark:text-white/90 leading-[1.00] tracking-[-1.5px] mb-4">
            Simple, honest pricing
          </h2>
          <p className="text-[20px] text-notion-gray-500 dark:text-white/55 font-medium leading-[1.40] tracking-[-0.125px]">
            Start for free. Upgrade when you need more.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl border p-8 flex flex-col ${
                plan.highlight
                  ? "bg-notion-white dark:bg-[#252525] border-notion-blue shadow-[var(--shadow-notion-deep)] border-l-[4px]"
                  : "bg-[#f6f5f4] dark:bg-[#202020] border-black/10 dark:border-white/10"
              }`}
            >
              {plan.badge && (
                <span className="absolute top-5 right-5 text-[11px] font-semibold px-2.5 py-1 bg-notion-badge-bg dark:bg-notion-badge-text/20 text-notion-badge-text rounded-full tracking-[0.125px]">
                  {plan.badge}
                </span>
              )}

              <div className="mb-6">
                <p className="text-[14px] font-semibold text-notion-gray-500 dark:text-white/50 mb-1">
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-[40px] font-bold text-notion-black dark:text-white/90 tracking-[-1.5px]">
                    {plan.price}
                  </span>
                  <span className="text-[16px] text-notion-gray-500 dark:text-white/50 font-normal">
                    {plan.priceSub}
                  </span>
                </div>
                <p className="text-[15px] text-notion-gray-500 dark:text-white/55">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-center gap-2.5 text-[14px]">
                    <span
                      className={`shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        f.included
                          ? "bg-notion-badge-bg dark:bg-notion-badge-text/20 text-notion-blue"
                          : "bg-black/5 dark:bg-white/5 text-notion-gray-300 dark:text-white/25"
                      }`}
                    >
                      {f.included ? "✓" : "—"}
                    </span>
                    <span
                      className={
                        f.included
                          ? "text-notion-black dark:text-white/80"
                          : "text-notion-gray-300 dark:text-white/30"
                      }
                    >
                      {f.text}
                      {"soon" in f && f.soon && (
                        <span className="ml-2 text-[11px] text-notion-gray-300 dark:text-white/30 font-medium">
                          (coming soon)
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.ctaHref}
                className={`block text-center font-semibold text-[15px] py-2.5 px-4 rounded-[4px] transition-all active:scale-[0.98] shadow-sm ${
                  plan.highlight
                    ? "bg-notion-blue text-white hover:bg-notion-blue-hover"
                    : "bg-black/5 dark:bg-white/10 text-notion-black dark:text-white/90 hover:bg-black/10 dark:hover:bg-white/15"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
