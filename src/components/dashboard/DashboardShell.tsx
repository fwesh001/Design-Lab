'use client';

import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Workspace } from './Workspace';
import { BottomNav } from './BottomNav';

export function DashboardShell() {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar activeTool={activeTool} onSelectTool={setActiveTool} />
      <Workspace activeTool={activeTool} />
      <BottomNav activeTool={activeTool} onSelectTool={setActiveTool} />
    </div>
  );
}
