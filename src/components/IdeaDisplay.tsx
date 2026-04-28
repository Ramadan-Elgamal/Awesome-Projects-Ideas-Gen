"use client";

import { RefreshCcw, Bookmark, FileDown, Check, Wand2 } from "lucide-react";
import { useState } from "react";
import { saveIdea } from "@/actions/libraryActions";
import { generateDetails } from "@/actions/generateDetails";
import { authClient } from "@/lib/auth-client";

interface IdeaDisplayProps {
  idea: {
    title: string;
    description: string;
    audience: string;
    stack: string;
  };
  onRegenerate: () => void;
  isLoading: boolean;
}

export function IdeaDisplay({ idea, onRegenerate, isLoading }: IdeaDisplayProps) {
  const stacks = idea.stack.split(",").map(s => s.trim()).filter(Boolean);
  const { data: session } = authClient.useSession();
  
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState("");
  
  const [features, setFeatures] = useState<string[] | null>(null);
  const [isGeneratingDetails, setIsGeneratingDetails] = useState(false);

  const handleSave = async () => {
    if (!session) {
      setError("Please sign in to save ideas.");
      return;
    }
    
    setIsSaving(true);
    setError("");
    
    const result = await saveIdea({ ...idea, features: features || [] });
    
    if (result.success) {
      setIsSaved(true);
    } else {
      setError(result.error || "Failed to save.");
    }
    setIsSaving(false);
  };

  const handleGetDetails = async () => {
    setIsGeneratingDetails(true);
    setError("");
    
    const result = await generateDetails(idea);
    
    if (result.success) {
      setFeatures(result.data ?? null);
    } else {
      setError(result.error || "Failed to generate details.");
    }
    setIsGeneratingDetails(false);
  };

  return (
    <div className="bg-notion-white dark:bg-[#202020] border border-black/10 dark:border-white/10 rounded-xl p-6 md:p-8 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-left shadow-[var(--shadow-notion-card)]">
      <div className="space-y-5">
        {/* Header */}
        <div>
          <h2 className="text-[26px] font-bold text-notion-black dark:text-white/90 leading-[1.23] tracking-[-0.625px] mb-2">
            {idea.title}
          </h2>
          <p className="text-[16px] text-notion-gray-500 dark:text-white/60 leading-[1.5] font-normal">
            {idea.description}
          </p>
        </div>

        {/* Audience */}
        <div>
          <span className="text-[14px] font-semibold text-notion-black dark:text-white/90">Target Audience: </span>
          <span className="text-[14px] text-notion-gray-500 dark:text-white/60">{idea.audience}</span>
        </div>

        {/* Tech Stack Tags */}
        {stacks.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {stacks.map((stackName, idx) => (
              <span 
                key={idx} 
                className="text-[12px] font-semibold px-2 py-1 bg-notion-badge-bg dark:bg-notion-badge-text/20 border border-notion-badge-text/10 dark:border-transparent rounded-full text-notion-badge-text tracking-[0.125px]"
              >
                {stackName}
              </span>
            ))}
          </div>
        )}

        {/* Features / Details */}
        {features && features.length > 0 && (
          <div className="pt-5 border-t border-black/10 dark:border-white/10 mt-5">
            <h3 className="text-[16px] text-notion-black dark:text-white/90 font-bold mb-3 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-notion-blue" /> 
              Core Features & Milestones
            </h3>
            <ul className="space-y-2">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[15px] text-notion-gray-500 dark:text-white/60 leading-relaxed">
                  <span className="text-notion-gray-300 dark:text-white/30 mt-0.5">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && (
          <div className="text-red-600 text-sm font-medium pt-2">{error}</div>
        )}

        {/* Action Bar */}
        <div className="pt-6 mt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3">
          <button 
            onClick={onRegenerate}
            disabled={isLoading || isGeneratingDetails}
            className="flex items-center gap-2 px-4 py-2 bg-black/5 dark:bg-white/5 text-notion-black dark:text-white/90 hover:bg-black/10 dark:hover:bg-white/10 transition-colors rounded-[4px] text-[15px] font-semibold disabled:opacity-50"
          >
            <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? "Generating..." : "Regenerate"}
          </button>
          
          <button 
            onClick={handleGetDetails}
            disabled={isLoading || isGeneratingDetails || features !== null}
            className="flex items-center gap-2 px-4 py-2 text-notion-black dark:text-white/90 hover:bg-black/5 dark:hover:bg-white/5 transition-colors rounded-[4px] text-[15px] font-semibold disabled:opacity-50 disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
          >
            <Wand2 className={`w-4 h-4 ${isGeneratingDetails ? 'animate-pulse' : ''}`} />
            {isGeneratingDetails ? "Expanding..." : features !== null ? "Details Expanded" : "More Details"}
          </button>
          
          <button 
            onClick={handleSave}
            disabled={isSaving || isSaved}
            className={`flex items-center gap-2 px-4 py-2 transition-all rounded-[4px] text-[15px] font-semibold ml-auto shadow-sm ${
              isSaved 
                ? "bg-[#1aae39] text-white" 
                : "bg-notion-blue text-white hover:bg-notion-blue-hover active:scale-95"
            } disabled:opacity-70 disabled:active:scale-100`}
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isSaved ? "Saved" : isSaving ? "Saving..." : "Save to Library"}
          </button>
        </div>
      </div>
    </div>
  );
}
