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
    <div className="w-full max-w-2xl mx-auto mt-12">
      <form 
        id="generator-form"
        onSubmit={handleSubmit} 
        className="bg-[#1A1A24] border border-white/10 rounded-[4px] p-6 space-y-6"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="stack" className="block text-sm font-medium text-[#EDEDED] mb-1">
              Tech Stack
            </label>
            <input
              type="text"
              id="stack"
              name="stack"
              placeholder="e.g., React, Python, Web3..."
              className="w-full bg-[#0D0D12] border border-white/10 rounded-[4px] px-4 py-2.5 text-[#EDEDED] placeholder-[#8A8A93] focus:outline-none focus:border-[#00F0FF] transition-colors"
            />
          </div>

          <div>
            <label htmlFor="skill" className="block text-sm font-medium text-[#EDEDED] mb-1">
              Skill Level
            </label>
            <select
              id="skill"
              name="skill"
              defaultValue="Intermediate"
              className="w-full bg-[#0D0D12] border border-white/10 rounded-[4px] px-4 py-2.5 text-[#EDEDED] focus:outline-none focus:border-[#00F0FF] transition-colors appearance-none"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label htmlFor="focus" className="block text-sm font-medium text-[#EDEDED] mb-1">
              Focus / Interests
            </label>
            <input
              type="text"
              id="focus"
              name="focus"
              placeholder="What are you trying to learn?"
              className="w-full bg-[#0D0D12] border border-white/10 rounded-[4px] px-4 py-2.5 text-[#EDEDED] placeholder-[#8A8A93] focus:outline-none focus:border-[#00F0FF] transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#00F0FF] text-[#0D0D12] font-semibold py-3 px-4 rounded-[4px] hover:bg-[#00F0FF]/90 transition-all disabled:opacity-70 flex justify-center items-center"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#0D0D12] border-t-transparent rounded-full animate-spin"></span>
              Igniting...
            </span>
          ) : (
            "Generate"
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 border border-red-500/20 bg-red-500/10 rounded-[4px]">
          <p className="text-sm text-red-400">{error}</p>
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
