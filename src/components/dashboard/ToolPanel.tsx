'use client';

import { CreditCard, Scissors, Layers, Sparkles, Upload } from 'lucide-react';

const toolConfig: Record<string, { title: string; description: string; icon: typeof CreditCard }> = {
  passport: {
    title: 'Passport Studio',
    description: 'Generate passport-sized photos with precise dimensions.',
    icon: CreditCard,
  },
  'remove-bg': {
    title: 'Background Removal',
    description: 'Instantly remove backgrounds from any image.',
    icon: Scissors,
  },
  'change-bg': {
    title: 'Background Change',
    description: 'Swap backgrounds with a new scene or color.',
    icon: Layers,
  },
  'idea-to-design': {
    title: 'Idea to Design',
    description: 'Describe your vision and generate a custom design.',
    icon: Sparkles,
  },
};

interface ToolPanelProps {
  toolId: string;
}

export function ToolPanel({ toolId }: ToolPanelProps) {
  const config = toolConfig[toolId];

  if (!config) {
    return (
      <div className="flex items-center justify-center h-full text-neutral-400">
        Tool not found
      </div>
    );
  }

  const Icon = config.icon;

  return (
    <div className="p-6 lg:p-8 h-full flex flex-col">
      {/* Tool Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-500 text-white">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">{config.title}</h2>
          <p className="text-sm text-neutral-500">{config.description}</p>
        </div>
      </div>

      {/* Dropzone */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-lg border-2 border-dashed border-neutral-300 rounded-2xl p-12 text-center hover:border-primary-400 hover:bg-primary-50/30 transition-all cursor-pointer">
          <Upload className="w-10 h-10 text-neutral-300 mx-auto mb-4" />
          <p className="text-sm font-medium text-neutral-600 mb-1">
            Drop an image here or click to upload
          </p>
          <p className="text-xs text-neutral-400">
            PNG, JPG, WEBP up to 10 MB
          </p>
        </div>
      </div>
    </div>
  );
}
