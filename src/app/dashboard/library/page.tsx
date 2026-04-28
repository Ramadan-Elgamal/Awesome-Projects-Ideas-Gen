"use client";

import { useEffect, useState } from "react";
import { getSavedIdeas, deleteIdea } from "@/actions/libraryActions";
import Link from "next/link";
import { Trash2, Lightbulb } from "lucide-react";

export default function DashboardLibraryPage() {
  const [ideas, setIdeas] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getSavedIdeas().then((result) => {
      if (result.success) setIdeas(result.data);
      else setError(result.error || "Failed to load library.");
      setIsLoading(false);
    });
  }, []);

  const handleDelete = async (id: string) => {
    const prev = [...ideas];
    setIdeas(ideas.filter((i) => i.id !== id));
    const result = await deleteIdea(id);
    if (!result.success) {
      setIdeas(prev);
      alert(result.error || "Failed to delete idea.");
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 md:p-8">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="h-8 w-40 bg-black/5 dark:bg-white/5 animate-pulse rounded" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-52 bg-black/5 dark:bg-white/5 animate-pulse rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-[32px] font-bold text-notion-black dark:text-white/90 tracking-[-1px] mb-1">
            Your Library
          </h1>
          <p className="text-[15px] text-notion-gray-500 dark:text-white/50">
            {ideas.length} saved blueprint{ideas.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/dashboard/generate"
          className="shrink-0 inline-flex items-center gap-2 bg-notion-blue text-white font-semibold text-[14px] px-4 py-2.5 rounded-[6px] hover:bg-notion-blue-hover transition-colors shadow-sm"
        >
          <Lightbulb className="w-4 h-4" />
          Generate New
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-500/20 dark:border-red-500/30 rounded-[4px] text-red-600 dark:text-red-400 font-medium text-[14px]">
          {error}
        </div>
      )}

      {ideas.length === 0 && !error ? (
        <div className="text-center py-24 bg-[#f6f5f4] dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl">
          <p className="text-[16px] text-notion-gray-500 dark:text-white/50 mb-5 font-normal">
            Your library is empty. Generate your first idea!
          </p>
          <Link
            href="/dashboard/generate"
            className="inline-block bg-notion-blue text-white font-semibold text-[14px] px-5 py-2.5 rounded-[6px] hover:bg-notion-blue-hover transition-colors"
          >
            Generate Idea →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ideas.map((idea) => {
            const stacks = (idea.tags || idea.stack || "")
              .split(",")
              .map((s: string) => s.trim())
              .filter(Boolean);
            return (
              <div
                key={idea.id}
                className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-6 flex flex-col hover:shadow-[var(--shadow-notion-card)] transition-all shadow-sm"
              >
                <div className="flex-1">
                  <h3 className="font-bold text-notion-black dark:text-white/90 text-[18px] mb-2 leading-[1.3] tracking-[-0.25px] line-clamp-2">
                    {idea.title}
                  </h3>
                  <p className="text-[13px] text-notion-gray-500 dark:text-white/55 leading-[1.5] line-clamp-3 mb-4 font-normal">
                    {idea.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {stacks.slice(0, 3).map((stack: string, idx: number) => (
                    <span
                      key={idx}
                      className="font-semibold text-[11px] px-2 py-0.5 bg-notion-badge-bg dark:bg-notion-badge-text/20 border border-notion-badge-text/10 dark:border-transparent rounded-full text-notion-badge-text"
                    >
                      {stack}
                    </span>
                  ))}
                  {stacks.length > 3 && (
                    <span className="font-semibold text-[11px] px-2 py-0.5 bg-black/5 dark:bg-white/5 rounded-full text-notion-gray-500 dark:text-white/40">
                      +{stacks.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-black/10 dark:border-white/10 pt-4 mt-auto">
                  <span className="text-[13px] text-notion-gray-300 dark:text-white/30 font-normal">
                    Saved idea
                  </span>
                  <button
                    onClick={() => handleDelete(idea.id)}
                    className="text-notion-gray-300 dark:text-white/30 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 rounded"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
