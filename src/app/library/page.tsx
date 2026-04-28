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
      <main className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="h-8 w-48 bg-white/5 animate-pulse rounded mb-2"></div>
          <div className="h-4 w-64 bg-white/5 animate-pulse rounded"></div>
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-2xl font-bold text-[#EDEDED] mb-2">Sign in to view your library</h1>
        <p className="text-[#8A8A93] mb-6">You need an account to save and view project blueprints.</p>
        <Link href="/auth" className="bg-[#00F0FF] text-[#0D0D12] font-semibold py-2.5 px-6 rounded-[4px] transition-colors hover:bg-[#00D0DD]">
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="flex-1 p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-[#EDEDED] mb-2 tracking-tight">Your Library</h1>
          <p className="text-[#8A8A93]">Saved project blueprints.</p>
        </header>

        {error && (
          <div className="p-4 mb-8 bg-red-500/10 border border-red-500/30 rounded text-red-500">
            {error}
          </div>
        )}

        {ideas.length === 0 && !error ? (
          <div className="text-center py-20 bg-[#1A1A24] border border-white/5 rounded-[4px]">
            <p className="text-[#8A8A93] mb-6">Your library is empty. Let's generate something to build.</p>
            <Link href="/" className="bg-white/5 text-[#EDEDED] font-medium py-2 px-4 rounded-[4px] transition-colors hover:bg-white/10">
              Back to Generator
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => {
              const stacks = (idea.tags || idea.stack || "").split(",").map((s: string) => s.trim()).filter(Boolean);
              
              return (
                <div key={idea.id} className="bg-[#1A1A24] border border-white/10 rounded-[4px] p-5 flex flex-col group hover:border-white/20 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#EDEDED] text-lg mb-2 leading-tight line-clamp-2" title={idea.title}>
                      {idea.title}
                    </h3>
                    <p className="text-[#8A8A93] text-sm line-clamp-3 mb-4">
                      {idea.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {stacks.slice(0, 3).map((stack: string, idx: number) => (
                      <span key={idx} className="font-mono text-[10px] px-1.5 py-0.5 bg-black/30 border border-white/5 rounded text-[#EDEDED]">
                        {stack}
                      </span>
                    ))}
                    {stacks.length > 3 && (
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-black/30 border border-white/5 rounded text-[#8A8A93]">
                        +{stacks.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                    <button 
                      className="text-sm font-medium text-[#EDEDED] flex items-center gap-1.5 hover:text-[#00F0FF] transition-colors"
                    >
                      Open Blueprint <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(idea.id)}
                      className="text-[#8A8A93] hover:text-red-400 transition-colors p-1"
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
