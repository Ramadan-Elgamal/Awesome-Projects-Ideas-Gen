"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. The free plan gives you 10 idea generations per day, forever. No credit card needed to start. You only need an account to save ideas to your library.",
  },
  {
    q: "What makes Ignite different from just asking ChatGPT?",
    a: "Ignite is purpose-built. It produces structured, developer-oriented ideas with a consistent format — problem statement, target audience, stack recommendations, and feature milestones. ChatGPT produces prose. We produce actionable blueprints.",
  },
  {
    q: "Can I use it for any tech stack?",
    a: "Yes. You can enter any combination of languages, frameworks, or tools — React, Python, Rust, Go, Flutter, Web3, anything. The AI adapts the idea and architecture to match.",
  },
  {
    q: "Is my library private?",
    a: "Yes. Your saved ideas are private to your account and are never shared without your permission. Publishing to the community is always opt-in.",
  },
  {
    q: "What's coming next?",
    a: "We're building a Kanban project board to track progress on your ideas, and a boilerplate export feature that generates a starter .zip for your idea's architecture. Both are included in the Builder plan when they launch.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-[#f6f5f4] dark:bg-[#202020] border-t border-black/10 dark:border-white/10">
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[48px] font-bold text-notion-black dark:text-white/90 leading-[1.00] tracking-[-1.5px] mb-4">
            Common questions
          </h2>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-black/10 dark:divide-white/10 border border-black/10 dark:border-white/10 rounded-xl overflow-hidden bg-notion-white dark:bg-[#252525] shadow-[var(--shadow-notion-card)]">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors"
              >
                <span className="text-[16px] font-semibold text-notion-black dark:text-white/90">
                  {faq.q}
                </span>
                <span className="text-[20px] text-notion-gray-300 dark:text-white/30 shrink-0 transition-transform duration-200" style={{ transform: open === i ? "rotate(45deg)" : "none" }}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-[15px] text-notion-gray-500 dark:text-white/60 leading-[1.60] font-normal">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
