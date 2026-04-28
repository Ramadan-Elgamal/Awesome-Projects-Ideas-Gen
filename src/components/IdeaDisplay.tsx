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
      setFeatures(result.data);
    } else {
      setError(result.error || "Failed to generate details.");
    }
    setIsGeneratingDetails(false);
  };

  return (
    <div className="bg-[#1A1A24] border border-white/10 rounded-[4px] p-6 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-left">
      <div className="space-y-4">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-semibold text-[#EDEDED] leading-tight mb-2">
            {idea.title}
          </h2>
          <p className="text-[#8A8A93] leading-relaxed">
            {idea.description}
          </p>
        </div>

        {/* Audience */}
        <div className="pt-2">
          <span className="text-sm font-medium text-[#EDEDED]">Target Audience: </span>
          <span className="text-sm text-[#8A8A93]">{idea.audience}</span>
        </div>

        {/* Tech Stack Tags */}
        {stacks.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {stacks.map((stackName, idx) => (
              <span 
                key={idx} 
                className="font-mono text-xs px-2 py-1 bg-black/30 border border-white/5 rounded-[4px] text-[#EDEDED] hover:bg-white/5 transition-colors"
              >
                {stackName}
              </span>
            ))}
          </div>
        )}

        {/* Features / Details */}
        {features && features.length > 0 && (
          <div className="pt-4 border-t border-white/5 mt-4">
            <h3 className="text-[#EDEDED] font-semibold mb-3 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-[#00F0FF]" /> 
              Core Features & Milestones
            </h3>
            <ul className="space-y-2">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-[#8A8A93]">
                  <span className="text-[#00F0FF] mt-0.5">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && (
          <div className="text-red-500 text-sm pt-2">{error}</div>
        )}

        {/* Action Bar */}
        <div className="pt-6 mt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
          <button 
            onClick={onRegenerate}
            disabled={isLoading || isGeneratingDetails}
            className="flex items-center gap-2 px-4 py-2 bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-colors rounded-[4px] text-sm font-medium disabled:opacity-50"
          >
            <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? "Generating..." : "Regenerate"}
          </button>
          
          <button 
            onClick={handleGetDetails}
            disabled={isLoading || isGeneratingDetails || features !== null}
            className="flex items-center gap-2 px-4 py-2 text-[#EDEDED] hover:bg-white/5 transition-colors rounded-[4px] text-sm font-medium disabled:opacity-50 disabled:hover:bg-transparent"
          >
            <Wand2 className={`w-4 h-4 ${isGeneratingDetails ? 'animate-pulse' : ''}`} />
            {isGeneratingDetails ? "Expanding..." : features !== null ? "Details Expanded" : "More Details"}
          </button>
          
          <button 
            onClick={handleSave}
            disabled={isSaving || isSaved}
            className={`flex items-center gap-2 px-4 py-2 transition-colors rounded-[4px] text-sm font-medium ml-auto ${
              isSaved 
                ? "bg-[#00F0FF] text-[#0D0D12]" 
                : "text-[#EDEDED] hover:bg-white/5"
            } disabled:opacity-50`}
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isSaved ? "Saved" : isSaving ? "Saving..." : "Save to Library"}
          </button>
        </div>
      </div>
    </div>
  );
}
