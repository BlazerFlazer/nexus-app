'use client';

import { useEffect, useRef, useState } from 'react';

const TICKER_ITEMS = [
  'NEXT.JS', 'REACT', 'TAILWIND CSS', 'WEB DEVELOPMENT', 'OPEN SOURCE',
  'MODERN UI', 'PERFORMANCE', 'SCALABLE', 'NEXT.JS', 'REACT', 'TAILWIND CSS',
  'WEB DEVELOPMENT', 'OPEN SOURCE', 'MODERN UI', 'PERFORMANCE', 'SCALABLE',
];

const CUBE_FACES = ['REACT', 'NEXT.JS', 'CSS3', 'HTML5', 'TAILWIND', 'JS'];

export default function Hero3D() {
  const [typed, setTyped] = useState('');
  const fullText = 'Build the future.';
  const indexRef = useRef(0);

  // Typewriter
  useEffect(() => {
    const interval = setInterval(() => {
      if (indexRef.current < fullText.length) {
        setTyped(fullText.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen grid-bg flex flex-col items-center justify-center overflow-hidden pt-16">

      {/* Ambient orbs */}
      <div className="orb w-96 h-96 top-20 -left-48 opacity-10 animate-float"
        style={{ background: 'var(--fg)' }} />
      <div className="orb w-64 h-64 bottom-20 -right-32 opacity-5 animate-float-delay"
        style={{ background: 'var(--fg)' }} />

      {/* Corner labels */}
      <span className="absolute top-20 left-6 font-mono text-xs opacity-20">SYS_001</span>
      <span className="absolute top-20 right-6 font-mono text-xs opacity-20">v2.0.0</span>
      <span className="absolute bottom-20 left-6 font-mono text-xs opacity-20">NEXUS CORP</span>
      <span className="absolute bottom-20 right-6 font-mono text-xs opacity-20">© 2025</span>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center">

        {/* Left: text */}
        <div className="space-y-8">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--fg)' }} />
            <span className="font-mono text-xs opacity-40 tracking-widest uppercase">
              Startup Technology — 2025
            </span>
          </div>

          {/* Headline with typewriter */}
          <div>
            <h1 className="glitch text-5xl md:text-7xl font-black tracking-tight leading-none"
              data-text={typed}>
              {typed}
              <span className="blink">_</span>
            </h1>
            <p className="mt-4 text-lg opacity-50 font-light max-w-md leading-relaxed">
              We ship fast, scalable, and beautiful web products.
              From zero to production — powered by Next.js.
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            {[['12', 'projects'], ['3K+', 'users'], ['99%', 'uptime']].map(([n, l]) => (
              <div key={l}>
                <div className="font-mono text-2xl font-bold">{n}</div>
                <div className="font-mono text-xs opacity-40 uppercase tracking-widest">{l}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a href="/projects"
              className="px-6 py-3 font-mono text-sm font-bold rounded-sm transition-opacity hover:opacity-70"
              style={{ background: 'var(--fg)', color: 'var(--bg)' }}>
              View Projects →
            </a>
            <a href="/contact"
              className="px-6 py-3 font-mono text-sm border rounded-sm transition-opacity hover:opacity-70"
              style={{ borderColor: 'var(--fg)' }}>
              Get in touch
            </a>
          </div>
        </div>

        {/* Right: 3D Cube */}
        <div className="flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            {/* Outer ring */}
            <div className="absolute w-72 h-72 rounded-full border border-dashed opacity-10 animate-spin-slow"
              style={{ borderColor: 'var(--fg)' }} />
            <div className="absolute w-56 h-56 rounded-full border opacity-5 animate-pulse-slow"
              style={{ borderColor: 'var(--fg)' }} />

            {/* Cube */}
            <div className="scene">
              <div className="cube">
                {CUBE_FACES.map((face, i) => (
                  <div
                    key={face}
                    className={`cube__face cube__face--${['front','back','right','left','top','bottom'][i]}`}
                  >
                    {face}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="absolute bottom-0 left-0 right-0 py-3 border-t overflow-hidden"
        style={{ borderColor: 'var(--border)' }}>
        <div className="ticker-wrap">
          <div className="ticker font-mono text-xs opacity-20 tracking-widest">
            {TICKER_ITEMS.map((item, i) => (
              <span key={i} className="mx-6">{item} —</span>
            ))}
            {TICKER_ITEMS.map((item, i) => (
              <span key={`b${i}`} className="mx-6">{item} —</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
