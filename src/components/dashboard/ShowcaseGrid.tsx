'use client';

import Link from 'next/link';

const recentItems = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  // Placeholder colored squares representing generated assets
  color: [
    'bg-primary-100',
    'bg-accent-100',
    'bg-neutral-100',
    'bg-primary-200',
    'bg-accent-200',
    'bg-neutral-200',
  ][i],
}));

export function ShowcaseGrid() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-neutral-900">
          Recent Designs
        </h2>
        <Link
          href="/dashboard/all"
          className="text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {recentItems.map((item) => (
          <div
            key={item.id}
            className={`aspect-square rounded-xl ${item.color} border border-neutral-200 flex items-center justify-center`}
          >
            <span className="text-neutral-400 text-sm">512 × 512</span>
          </div>
        ))}
      </div>
    </div>
  );
}
