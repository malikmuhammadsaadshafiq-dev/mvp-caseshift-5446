'use client';

import { Copy, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HistoryItem {
  id: string;
  originalText: string;
  convertedText: string;
  caseType: string;
  timestamp: string;
  characterCount: number;
}

interface HistoryCardProps {
  item: HistoryItem;
  darkMode: boolean;
  onCopy: () => void;
  onDelete: () => void;
}

export default function HistoryCard({ item, darkMode, onCopy, onDelete }: HistoryCardProps) {
  return (
    <div 
      className={cn(
        "group flex items-center justify-between p-4 rounded-2xl border transition-all",
        darkMode 
          ? "bg-slate-900/40 border-slate-800 hover:border-slate-700" 
          : "bg-white/60 border-violet-100 hover:border-violet-200"
      )}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", darkMode ? "bg-violet-500/20 text-violet-300" : "bg-violet-100 text-violet-700")}>
            {item.caseType}
          </span>
          <span className={cn("text-xs", darkMode ? "text-slate-500" : "text-violet-600/60")}>
            {new Date(item.timestamp).toLocaleDateString()}
          </span>
        </div>
        <div className={cn("font-mono text-sm truncate", darkMode ? "text-slate-200" : "text-violet-900")}>
          {item.convertedText}
        </div>
        <div className={cn("text-xs truncate", darkMode ? "text-slate-500" : "text-violet-600/60")}>
          Original: {item.originalText}
        </div>
      </div>
      <div className="flex items-center gap-2 ml-4">
        <button
          onClick={(e) => { e.stopPropagation(); onCopy(); }}
          className={cn("p-2 rounded-lg transition-colors", darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-violet-100 text-violet-600")}
        >
          <Copy className="w-4 h-4" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className={cn("p-2 rounded-lg transition-colors", darkMode ? "hover:bg-red-900/30 text-slate-400 hover:text-red-400" : "hover:bg-red-50 text-slate-400 hover:text-red-600")}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}