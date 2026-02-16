'use client';

import { Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CaseCardProps {
  label: string;
  desc: string;
  result: string;
  darkMode: boolean;
  onCopy: () => void;
}

export default function CaseCard({ label, desc, result, darkMode, onCopy }: CaseCardProps) {
  return (
    <div 
      className={cn(
        "group flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer hover:scale-[1.02]",
        darkMode 
          ? "bg-slate-800/50 border-slate-700 hover:border-violet-500/50" 
          : "bg-white/40 border-violet-100 hover:border-violet-300"
      )}
      onClick={onCopy}
    >
      <div>
        <div className={cn("font-mono text-sm font-medium mb-1", darkMode ? "text-slate-200" : "text-violet-900")}>
          {result}
        </div>
        <div className={cn("text-xs", darkMode ? "text-slate-500" : "text-violet-600/60")}>
          {label} • {desc}
        </div>
      </div>
      <button
        type="button"
        className={cn(
          "p-2 rounded-lg transition-colors",
          darkMode ? "hover:bg-slate-700 text-slate-400" : "hover:bg-violet-100 text-violet-600"
        )}
      >
        <Copy className="w-4 h-4" />
      </button>
    </div>
  );
}