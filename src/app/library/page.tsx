"use client";

import { useEffect, useState } from "react";
import { getSavedIdeas, deleteIdea } from "@/actions/libraryActions";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { Trash2, ExternalLink } from "lucide-react";

export default function LibraryPage() {
  const { data: session, isPending } = authClient.useSession();
  const [ideas, setIdeas] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadIdeas() {
      if (!session) {
        setIsLoading(false);
        return;
      }
      
      const result = await getSavedIdeas();
      if (result.success) {
        setIdeas(result.data);
      } else {
        setError(result.error || "Failed to load library.");
      }
      setIsLoading(false);
    }
    
    if (!isPending) {
      loadIdeas();
    }
  }, [session, isPending]);

  const handleDelete = async (id: string) => {
    const prev = [...ideas];
    setIdeas(ideas.filter(i => i.id !== id));
    
    const result = await deleteIdea(id);
    if (!result.success) {
      setIdeas(prev);
      alert(result.error || "Failed to delete idea.");
    }
  };

  if (isPending || isLoading) {
    return (
      <main className="flex-1 p-8 bg-notion-warm-white dark:bg-[#191919] min-h-[calc(100vh-56px)]">
        <div className="max-w-5xl mx-auto">
          <div className="h-8 w-48 bg-black/5 dark:bg-white/5 animate-pulse rounded mb-2"></div>
          <div className="h-4 w-64 bg-black/5 dark:bg-white/5 animate-pulse rounded"></div>
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-notion-warm-white dark:bg-[#191919] min-h-[calc(100vh-56px)]">
        <h1 className="text-[26px] font-bold text-notion-black dark:text-white/90 mb-2 tracking-[-0.625px]">Sign in to view your library</h1>
        <p className="text-[16px] text-notion-gray-500 dark:text-white/60 mb-6 font-normal">You need an account to save and view project blueprints.</p>
        <Link href="/auth" className="bg-notion-blue text-white font-semibold py-2 px-4 rounded-[4px] hover:bg-notion-blue-hover transition-all active:scale-95 shadow-sm">
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="flex-1 p-8 bg-notion-warm-white dark:bg-[#191919] min-h-[calc(100vh-56px)]">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-[40px] font-bold text-notion-black dark:text-white/90 mb-2 leading-[1.5] tracking-normal">Your Library</h1>
          <p className="text-[16px] text-notion-gray-500 dark:text-white/60">Saved project blueprints.</p>
        </header>

        {error && (
          <div className="p-4 mb-8 bg-red-50 dark:bg-red-900/20 border border-red-500/20 dark:border-red-500/30 rounded-[4px] text-red-600 dark:text-red-400 font-medium text-[14px]">
            {error}
          </div>
        )}

        {ideas.length === 0 && !error ? (
          <div className="text-center py-20 bg-notion-white dark:bg-[#202020] border border-black/10 dark:border-white/10 rounded-xl shadow-sm">
            <p className="text-[16px] text-notion-gray-500 dark:text-white/60 mb-6 font-normal">Your library is empty. Let's generate something to build.</p>
            <Link href="/" className="bg-notion-blue text-white font-semibold text-[15px] py-2 px-4 rounded-[4px] hover:bg-notion-blue-hover transition-colors shadow-sm">
              Back to Generator
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => {
              const stacks = (idea.tags || idea.stack || "").split(",").map((s: string) => s.trim()).filter(Boolean);
              
              return (
                <div key={idea.id} className="bg-notion-white dark:bg-[#202020] border border-black/10 dark:border-white/10 rounded-xl p-6 flex flex-col group hover:shadow-[var(--shadow-notion-card)] transition-all shadow-sm">
                  <div className="flex-1">
                    <h3 className="font-bold text-notion-black dark:text-white/90 text-[22px] mb-2 leading-[1.27] tracking-[-0.25px] line-clamp-2" title={idea.title}>
                      {idea.title}
                    </h3>
                    <p className="text-[14px] text-notion-gray-500 dark:text-white/60 leading-[1.43] line-clamp-3 mb-5 font-normal">
                      {idea.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {stacks.slice(0, 3).map((stack: string, idx: number) => (
                      <span key={idx} className="font-semibold text-[12px] px-2 py-1 bg-notion-badge-bg dark:bg-notion-badge-text/20 border border-notion-badge-text/10 dark:border-transparent rounded-full text-notion-badge-text tracking-[0.125px]">
                        {stack}
                      </span>
                    ))}
                    {stacks.length > 3 && (
                      <span className="font-semibold text-[12px] px-2 py-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full text-notion-gray-500 dark:text-white/60 tracking-[0.125px]">
                        +{stacks.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-black/10 dark:border-white/10 pt-4 mt-auto">
                    <button 
                      className="text-[14px] font-semibold text-notion-black dark:text-white/90 flex items-center gap-1.5 hover:text-notion-blue transition-colors"
                    >
                      Open Blueprint <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(idea.id)}
                      className="text-notion-gray-300 dark:text-white/30 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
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
    </main>
  );
}
