import { GeneratorForm } from "@/components/GeneratorForm";

export default function Home() {
  return (
    <main className="flex-1 font-sans bg-notion-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-[64px] font-bold text-notion-black leading-none tracking-[-2.125px] mb-6">
          What do you want to build today?
        </h1>
        <p className="text-xl font-medium text-notion-gray-500 max-w-2xl mx-auto leading-relaxed">
          Ignite your next side project. No generic to-do apps allowed.
        </p>
      </section>

      {/* Input Form Section */}
      <section className="px-6 pb-24 bg-notion-warm-white py-12 border-t border-black/5">
        <GeneratorForm />
      </section>
    </main>
  );
}
