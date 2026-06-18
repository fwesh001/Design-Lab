'use client';

import {
  CreditCard,
  Scissors,
  Layers,
  Sparkles,
} from 'lucide-react';

interface BottomNavProps {
  activeTool: string | null;
  onSelectTool: (tool: string | null) => void;
}

const tools = [
  { id: 'passport', label: 'Passport', icon: CreditCard },
  { id: 'remove-bg', label: 'Remove BG', icon: Scissors },
  { id: 'change-bg', label: 'Change BG', icon: Layers },
  { id: 'idea-to-design', label: 'Generate', icon: Sparkles },
];

export function BottomNav({ activeTool, onSelectTool }: BottomNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 flex items-center justify-around h-16 px-2 z-50">
      {tools.map((tool) => {
        const Icon = tool.icon;
        const isActive = activeTool === tool.id;
        return (
          <button
            key={tool.id}
            onClick={() => onSelectTool(isActive ? null : tool.id)}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-2 rounded-lg transition-colors ${
              isActive
                ? 'text-primary-500'
                : 'text-neutral-400 hover:text-neutral-600'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{tool.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
