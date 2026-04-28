import { GeneratorForm } from "@/components/GeneratorForm";

export default function GeneratePage() {
  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto">
      <div className="mb-10">
        <h1 className="text-[32px] font-bold text-notion-black dark:text-white/90 tracking-[-1px] mb-2">
          Generate an Idea ✦
        </h1>
        <p className="text-[16px] text-notion-gray-500 dark:text-white/50 font-normal">
          Describe your stack and what you want to learn. We&apos;ll handle the rest.
        </p>
      </div>
      <GeneratorForm />
    </div>
  );
}
