'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeSwitcher from './ThemeSwitcher';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b"
      style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-mono font-bold text-lg tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded-sm flex items-center justify-center text-xs font-bold"
            style={{ background: 'var(--fg)', color: 'var(--bg)' }}>
            N
          </span>
          <span>NEXUS</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`nav-link text-sm font-medium transition-opacity ${
                  pathname === href ? 'active opacity-100' : 'opacity-50 hover:opacity-100'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <ThemeSwitcher />
          <Link
            href="/login"
            className="hidden md:block text-sm font-mono px-4 py-1.5 rounded-sm border transition-all duration-200 hover:opacity-70"
            style={{ borderColor: 'var(--fg)', color: 'var(--fg)' }}
          >
            Login →
          </Link>

          {/* Mobile burger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span className={`block w-5 h-px transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}
              style={{ background: 'var(--fg)' }} />
            <span className={`block w-5 h-px transition-all duration-300 ${open ? 'opacity-0' : ''}`}
              style={{ background: 'var(--fg)' }} />
            <span className={`block w-5 h-px transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}
              style={{ background: 'var(--fg)' }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden border-t transition-all duration-300 overflow-hidden ${open ? 'max-h-96' : 'max-h-0'}`}
        style={{ borderColor: 'var(--border)', background: 'var(--glass)' }}
      >
        <ul className="px-6 py-4 flex flex-col gap-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={`block text-sm font-medium py-1 ${
                  pathname === href ? 'opacity-100' : 'opacity-50'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/login" onClick={() => setOpen(false)}
              className="block text-sm font-mono opacity-70 py-1">
              Login →
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
