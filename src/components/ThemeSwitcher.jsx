'use client';

import { useTheme } from '../context/ThemeContext';

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-12 h-6 rounded-full border border-current transition-all duration-300 focus:outline-none group"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Track */}
      <span
        className="absolute inset-0 rounded-full transition-all duration-300"
        style={{ background: 'var(--card)' }}
      />
      {/* Thumb */}
      <span
        className={`absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 flex items-center justify-center text-xs
          ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0.5'}`}
        style={{ background: 'var(--fg)' }}
      >
        <span style={{ color: 'var(--bg)', fontSize: '10px' }}>
          {theme === 'dark' ? '☽' : '☀'}
        </span>
      </span>
    </button>
  );
}
