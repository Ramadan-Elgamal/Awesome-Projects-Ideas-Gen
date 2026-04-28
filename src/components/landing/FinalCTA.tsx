import Link from "next/link";

export function FinalCTA() {
  return (
    <section className="py-32 px-6 bg-notion-white dark:bg-[#191919] text-center relative overflow-hidden">
      {/* Decorative background spark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04] dark:opacity-[0.08] select-none"
      >
        <span className="text-[400px] font-bold text-notion-blue leading-none">✦</span>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <h2 className="text-[48px] sm:text-[56px] font-bold text-notion-black dark:text-white/90 leading-[1.00] tracking-[-2.125px] mb-6">
          Your next side project is
          <br />
          one prompt away.
        </h2>
        <p className="text-[20px] text-notion-gray-500 dark:text-white/55 font-medium leading-[1.40] tracking-[-0.125px] mb-10 max-w-xl mx-auto">
          Stop waiting for the perfect idea to appear. Let Ignite spark it.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <a
            href="#generator"
            className="w-full sm:w-auto bg-notion-blue text-white font-semibold text-[15px] px-8 py-3.5 rounded-[4px] hover:bg-notion-blue-hover active:scale-[0.98] transition-all shadow-sm"
          >
            Generate My First Idea — It&apos;s Free
          </a>
        </div>

        <p className="text-[14px] text-notion-gray-300 dark:text-white/30 font-normal">
          No account needed. Just your stack and curiosity.
        </p>
      </div>
    </section>
  );
}
