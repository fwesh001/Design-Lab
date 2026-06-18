'use client';

import { ShowcaseGrid } from './ShowcaseGrid';
import { ToolPanel } from './ToolPanel';

interface WorkspaceProps {
  activeTool: string | null;
}

export function Workspace({ activeTool }: WorkspaceProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-white">
      {activeTool ? (
        <ToolPanel toolId={activeTool} />
      ) : (
        <ShowcaseGrid />
      )}
    </main>
  );
}
