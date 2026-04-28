"use client";

import Link from "next/link";

const ROTATING_IDEAS = [
  "A CLI that detects dependency drift across monorepos",
  "A browser extension that summarizes GitHub PR diffs with AI",
  "A self-hosted uptime monitor with Slack alerts",
];

export function Hero() {
  return (
    <section className="relative pt-28 pb-20 px-6 text-center overflow-hidden bg-notion-white dark:bg-[#191919]">
      {/* Subtle background decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.035] dark:opacity-[0.06]"
      >
        <div className="w-[700px] h-[700px] rounded-full bg-notion-blue blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-notion-badge-bg dark:bg-notion-badge-text/20 border border-notion-badge-text/20 dark:border-transparent rounded-full text-notion-badge-text text-[12px] font-semibold tracking-[0.125px] mb-8">
          <span className="text-notion-blue">✦</span>
          AI-Powered &nbsp;·&nbsp; Free to Start
        </div>

        {/* Main headline */}
        <h1 className="text-[52px] sm:text-[64px] md:text-[72px] font-bold text-notion-black dark:text-white/90 leading-[1.00] tracking-[-2.125px] mb-6">
          Stop staring at
          <br />
          <span className="text-notion-blue">a blank editor.</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-[20px] font-medium text-notion-gray-500 dark:text-white/55 leading-[1.50] tracking-[-0.125px] max-w-2xl mx-auto mb-10">
          Tell us your stack and skill level. We&apos;ll generate a sharp,
          specific project idea you&apos;ll actually want to build — in seconds.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <a
            href="#generator"
            className="w-full sm:w-auto bg-notion-blue text-white font-semibold text-[15px] px-6 py-3 rounded-[4px] hover:bg-notion-blue-hover active:scale-[0.98] transition-all shadow-sm"
          >
            Generate My First Idea →
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto text-notion-black dark:text-white/90 font-semibold text-[15px] px-6 py-3 rounded-[4px] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            See how it works ↓
          </a>
        </div>

        {/* Micro-copy */}
        <p className="text-[14px] text-notion-gray-300 dark:text-white/35 font-normal">
          No account required to generate. Free forever.
        </p>

        {/* Rotating ideas ticker */}
        <div className="mt-14 flex flex-col items-center gap-2">
          <p className="text-[12px] font-semibold text-notion-gray-300 dark:text-white/30 tracking-[0.125px] uppercase mb-1">
            Ideas generated recently
          </p>
          <div className="flex flex-col sm:flex-row gap-2 flex-wrap justify-center">
            {ROTATING_IDEAS.map((idea, i) => (
              <span
                key={i}
                className="inline-block bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-lg px-4 py-2.5 text-[13px] text-notion-gray-500 dark:text-white/55 font-normal shadow-sm max-w-[280px] text-left"
              >
                &ldquo;{idea}&rdquo;
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
