import { GeneratorForm } from "@/components/GeneratorForm";

export default function Home() {
  return (
    <main className="flex-1 font-sans bg-notion-white dark:bg-[#191919]">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-[54px] md:text-[64px] font-bold text-notion-black dark:text-white/90 leading-[1.04] md:leading-[1.00] tracking-[-2.125px] mb-6 font-[family-name:var(--font-inter)]">
          What do you want to build today?
        </h1>
        <p className="text-xl font-medium text-notion-gray-500 dark:text-white/60 max-w-2xl mx-auto leading-relaxed">
          Ignite your next side project. No generic to-do apps allowed.
        </p>
      </section>

      {/* Input Form Section */}
      <section className="px-6 pb-24 bg-notion-warm-white dark:bg-[#202020] py-12 border-t border-black/5 dark:border-white/10">
        <GeneratorForm />
      </section>
    </main>
  );
}
