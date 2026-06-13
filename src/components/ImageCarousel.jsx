'use client';

import { useState, useEffect } from 'react';

const SLIDES = [
  {
    id: 1,
    label: 'Product Launch',
    subtitle: 'Q1 2025',
    bg: 'from-neutral-900 to-neutral-700',
    emoji: '🚀',
    desc: 'Shipped v1.0 with 500 beta users on day one.',
  },
  {
    id: 2,
    label: 'AI Integration',
    subtitle: 'Q2 2025',
    bg: 'from-neutral-800 to-neutral-600',
    emoji: '🤖',
    desc: 'Integrated machine learning pipeline into core product.',
  },
  {
    id: 3,
    label: 'Scale Up',
    subtitle: 'Q3 2025',
    bg: 'from-neutral-700 to-neutral-500',
    emoji: '📈',
    desc: 'Reached 3,000 users and 99.9% uptime milestone.',
  },
  {
    id: 4,
    label: 'Global Reach',
    subtitle: 'Q4 2025',
    bg: 'from-neutral-600 to-neutral-400',
    emoji: '🌍',
    desc: 'Expanded to 14 countries with multi-language support.',
  },
];

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('right');

  const go = (index, dir) => {
    if (isAnimating) return;
    setDirection(dir);
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(false);
    }, 300);
  };

  const prev = () => go((current - 1 + SLIDES.length) % SLIDES.length, 'left');
  const next = () => go((current + 1) % SLIDES.length, 'right');

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [current]);

  const slide = SLIDES[current];

  return (
    <div className="relative w-full overflow-hidden rounded-sm border"
      style={{ borderColor: 'var(--border)' }}>

      {/* Main slide */}
      <div
        className={`relative h-72 md:h-96 flex flex-col items-center justify-center p-12 transition-all duration-300
          ${isAnimating
            ? direction === 'right' ? '-translate-x-8 opacity-0' : 'translate-x-8 opacity-0'
            : 'translate-x-0 opacity-100'
          }`}
        style={{ background: 'var(--card)' }}
      >
        {/* Slide number */}
        <span className="absolute top-4 left-4 font-mono text-xs opacity-20">
          {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </span>

        {/* Content */}
        <div className="text-center space-y-4">
          <div className="text-6xl">{slide.emoji}</div>
          <div>
            <div className="font-mono text-xs opacity-40 tracking-widest uppercase">{slide.subtitle}</div>
            <h3 className="text-2xl md:text-3xl font-black mt-1">{slide.label}</h3>
            <p className="mt-3 opacity-50 max-w-sm mx-auto">{slide.desc}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'var(--border)' }}>
          <div
            key={current}
            className="h-full transition-none"
            style={{
              background: 'var(--fg)',
              animation: 'progress 5s linear forwards',
              width: '0%',
            }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
        <button onClick={prev}
          className="pointer-events-auto w-8 h-8 flex items-center justify-center border rounded-sm text-sm transition-opacity hover:opacity-70"
          style={{ borderColor: 'var(--border)', background: 'var(--glass)', backdropFilter: 'blur(8px)' }}>
          ←
        </button>
        <button onClick={next}
          className="pointer-events-auto w-8 h-8 flex items-center justify-center border rounded-sm text-sm transition-opacity hover:opacity-70"
          style={{ borderColor: 'var(--border)', background: 'var(--glass)', backdropFilter: 'blur(8px)' }}>
          →
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i, i > current ? 'right' : 'left')}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-1.5' : 'w-1.5 h-1.5 opacity-30'}`}
            style={{ background: 'var(--fg)' }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0% }
          to { width: 100% }
        }
      `}</style>
    </div>
  );
}
