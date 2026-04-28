import { GeneratorForm } from "@/components/GeneratorForm";

export default function Home() {
  return (
    <main className="flex-1 font-sans">      {/* Hero Section */}
      <section className="pt-24 pb-10 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#EDEDED]">
          What do you want to build today?
        </h1>
        <p className="text-[#8A8A93] text-lg max-w-xl mx-auto">
          Ignite your next side project. No generic to-do apps allowed.
        </p>
      </section>

      {/* Input Form Section */}
      <section className="px-6 pb-24">
        <GeneratorForm />
      </section>
    </main>
  );
}
