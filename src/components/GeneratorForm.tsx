"use client";

import { useState } from "react";
import { generateIdea } from "@/actions/generateIdea";
import { IdeaDisplay } from "./IdeaDisplay";

export function GeneratorForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ideaData, setIdeaData] = useState<any | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await generateIdea(formData);

    if (result.success) {
      setIdeaData(result.data);
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  }

  function handleRegenerate() {
    const form = document.getElementById("generator-form") as HTMLFormElement;
    if (form) {
      form.requestSubmit();
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <form 
        id="generator-form"
        onSubmit={handleSubmit} 
        className="bg-notion-white dark:bg-[#202020] border border-black/10 dark:border-white/10 rounded-xl p-6 md:p-8 space-y-6 shadow-[var(--shadow-notion-card)]"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="stack" className="block text-[15px] font-semibold text-notion-black dark:text-white/90 mb-1.5">
              Tech Stack
            </label>
            <input
              type="text"
              id="stack"
              name="stack"
              placeholder="e.g., React, Python, Web3..."
              className="w-full bg-notion-white dark:bg-[#191919] border border-[#dddddd] dark:border-white/20 rounded-[4px] px-3 py-2 text-notion-black dark:text-white/90 placeholder-notion-gray-300 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-notion-badge-text focus:border-transparent transition-all shadow-sm"
            />
          </div>

          <div>
            <label htmlFor="skill" className="block text-[15px] font-semibold text-notion-black dark:text-white/90 mb-1.5">
              Skill Level
            </label>
            <select
              id="skill"
              name="skill"
              defaultValue="Intermediate"
              className="w-full bg-notion-white dark:bg-[#191919] border border-[#dddddd] dark:border-white/20 rounded-[4px] px-3 py-2 text-notion-black dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-notion-badge-text focus:border-transparent transition-all shadow-sm"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label htmlFor="focus" className="block text-[15px] font-semibold text-notion-black dark:text-white/90 mb-1.5">
              Focus / Interests
            </label>
            <input
              type="text"
              id="focus"
              name="focus"
              placeholder="What are you trying to learn?"
              className="w-full bg-notion-white dark:bg-[#191919] border border-[#dddddd] dark:border-white/20 rounded-[4px] px-3 py-2 text-notion-black dark:text-white/90 placeholder-notion-gray-300 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-notion-badge-text focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-notion-blue text-white font-semibold text-[15px] py-2.5 px-4 rounded-[4px] hover:bg-notion-blue-hover active:scale-[0.98] transition-all disabled:opacity-70 disabled:active:scale-100 flex justify-center items-center shadow-sm"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Generating...
            </span>
          ) : (
            "Generate Idea"
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 border border-red-500/20 bg-red-50 dark:bg-red-900/20 rounded-[4px]">
          <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
        </div>
      )}

      {ideaData && (
        <IdeaDisplay 
          idea={ideaData} 
          onRegenerate={handleRegenerate}
          isLoading={isLoading} 
        />
      )}
    </div>
  );
}
