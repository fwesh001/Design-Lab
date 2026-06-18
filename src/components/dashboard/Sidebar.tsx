'use client';

import {
  CreditCard,
  Scissors,
  Layers,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  activeTool: string | null;
  onSelectTool: (tool: string | null) => void;
}

const tools = [
  {
    id: 'passport',
    label: 'Passport Studio',
    icon: CreditCard,
  },
  {
    id: 'remove-bg',
    label: 'Background Removal',
    icon: Scissors,
  },
  {
    id: 'change-bg',
    label: 'Background Change',
    icon: Layers,
  },
  {
    id: 'idea-to-design',
    label: 'Idea to Design',
    icon: Sparkles,
  },
];

export function Sidebar({ activeTool, onSelectTool }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col w-16 bg-neutral-50 border-r border-neutral-200 items-center py-6 gap-2 shrink-0">
      {tools.map((tool) => {
        const Icon = tool.icon;
        const isActive = activeTool === tool.id;
        return (
          <button
            key={tool.id}
            onClick={() => onSelectTool(isActive ? null : tool.id)}
            className={`group relative flex items-center justify-center w-10 h-10 rounded-lg transition-all ${
              isActive
                ? 'bg-primary-500 text-white shadow-sm'
                : 'text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100'
            }`}
            title={tool.label}
          >
            <Icon className="w-5 h-5" />
            {/* Tooltip */}
            <span className="absolute left-full ml-2 px-2 py-1 text-xs font-medium text-white bg-neutral-900 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
              {tool.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
