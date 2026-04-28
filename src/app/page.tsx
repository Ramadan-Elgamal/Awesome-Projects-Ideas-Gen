import { GeneratorForm } from "@/components/GeneratorForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0D0D12] text-[#EDEDED] font-sans selection:bg-[#00F0FF]/30">
      {/* Global Header */}
      <header className="border-b border-white/10 sticky top-0 z-50 bg-[#0D0D12]/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#00F0FF] rounded-sm rotate-45"></div>
            <span className="font-bold tracking-tight text-lg">Ignite</span>
          </div>
          <nav className="flex gap-6 text-sm font-medium text-[#8A8A93]">
            <a href="#" className="hover:text-[#EDEDED] transition-colors">Library</a>
            <a href="#" className="hover:text-[#EDEDED] transition-colors">Community</a>
            <a href="#" className="hover:text-[#EDEDED] transition-colors">Sign In</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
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
