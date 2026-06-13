'use client';

import { useState } from 'react';

const ITEMS = [
  { id: 1, label: 'Dashboard UI', category: 'Design', span: 'col-span-2', emoji: '📊' },
  { id: 2, label: 'Mobile App', category: 'Mobile', span: '', emoji: '📱' },
  { id: 3, label: 'Auth Flow', category: 'UX', span: '', emoji: '🔐' },
  { id: 4, label: 'API Docs', category: 'Dev', span: '', emoji: '📚' },
  { id: 5, label: 'Data Viz', category: 'Design', span: 'col-span-2', emoji: '📈' },
  { id: 6, label: 'Landing Page', category: 'Design', span: '', emoji: '🏠' },
  { id: 7, label: 'CLI Tool', category: 'Dev', span: '', emoji: '⌨️' },
  { id: 8, label: 'Design System', category: 'Design', span: 'col-span-2 row-span-2', emoji: '🎨', tall: true },
  { id: 9, label: 'Blog Engine', category: 'Dev', span: '', emoji: '✍️' },
];

const CATS = ['All', 'Design', 'Dev', 'Mobile', 'UX'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');

  const visible = ITEMS.filter(i => filter === 'All' || i.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-12">
      <div className="space-y-4">
        <div className="font-mono text-xs opacity-40 uppercase tracking-widest">Visual archive</div>
        <h1 className="text-5xl font-black">Gallery.</h1>
      </div>

      {/* Filter */}
      <div className="flex gap-3 flex-wrap">
        {CATS.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className="font-mono text-xs px-4 py-1.5 rounded-sm border transition-all duration-200"
            style={{
              borderColor: filter === cat ? 'var(--fg)' : 'var(--border)',
              background: filter === cat ? 'var(--fg)' : 'transparent',
              color: filter === cat ? 'var(--bg)' : 'var(--fg)',
              opacity: filter === cat ? 1 : 0.5,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ background: 'var(--border)' }}>
        {visible.map(({ id, label, category, span, emoji, tall }) => (
          <div
            key={id}
            className={`tech-card group cursor-pointer ${span} ${tall ? 'min-h-64' : 'h-48'} flex flex-col justify-between p-6`}
            style={{ background: 'var(--card)' }}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs opacity-30 uppercase">{category}</span>
              <span className="text-2xl group-hover:scale-110 transition-transform">{emoji}</span>
            </div>
            <div>
              <div className="font-bold text-lg group-hover:opacity-70 transition-opacity">{label}</div>
              <div className="font-mono text-xs opacity-30 mt-1">#{String(id).padStart(3, '0')}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
