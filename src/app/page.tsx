import { GeneratorForm } from "@/components/GeneratorForm";
import { Hero } from "@/components/landing/Hero";
import { SocialProof } from "@/components/landing/SocialProof";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { DemoCard } from "@/components/landing/DemoCard";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="flex-1 font-sans bg-notion-white dark:bg-[#191919]">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Social Proof Bar */}
      <SocialProof />

      {/* 3. Problem → Solution */}
      <ProblemSolution />

      {/* 4. How It Works */}
      <HowItWorks />

      {/* 5. Feature Showcase */}
      <Features />

      {/* 6. Live Demo Card */}
      <DemoCard />

      {/* 7. Generator — the actual product, linked to from all CTAs */}
      <section
        id="generator"
        className="py-24 px-6 bg-notion-white dark:bg-[#191919] border-t border-black/10 dark:border-white/10"
      >
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block px-3 py-1.5 bg-notion-badge-bg dark:bg-notion-badge-text/20 text-notion-badge-text rounded-full text-[12px] font-semibold tracking-[0.125px] mb-5">
            ✦ Try it now — Free
          </span>
          <h2 className="text-[40px] font-bold text-notion-black dark:text-white/90 leading-[1.15] tracking-[-1.5px] mb-4">
            Generate your first idea
          </h2>
          <p className="text-[18px] text-notion-gray-500 dark:text-white/55 font-medium leading-[1.40]">
            No account needed. Just fill in your stack and hit generate.
          </p>
        </div>
        <GeneratorForm />
      </section>

      {/* 8. Pricing */}
      <Pricing />

      {/* 9. FAQ */}
      <FAQ />

      {/* 10. Final CTA */}
      <FinalCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}
