import { RefreshCcw, Bookmark, FileDown } from "lucide-react";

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

  return (
    <div className="bg-[#1A1A24] border border-white/10 rounded-[4px] p-6 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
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

        {/* Action Bar */}
        <div className="pt-6 mt-4 border-t border-white/10 flex items-center gap-3">
          <button 
            onClick={onRegenerate}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-colors rounded-[4px] text-sm font-medium disabled:opacity-50"
          >
            <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? "Generating..." : "Regenerate"}
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2 text-[#EDEDED] hover:bg-white/5 transition-colors rounded-[4px] text-sm font-medium">
            <Bookmark className="w-4 h-4" />
            Bookmark
          </button>

          <button className="flex items-center gap-2 px-4 py-2 text-[#EDEDED] hover:bg-white/5 transition-colors rounded-[4px] text-sm font-medium">
            <FileDown className="w-4 h-4" />
            Export Blueprint
          </button>
        </div>
      </div>
    </div>
  );
}
