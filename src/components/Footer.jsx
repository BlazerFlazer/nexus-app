import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t mt-24" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-3">
            <div className="font-mono font-bold text-lg flex items-center gap-2">
              <span className="w-6 h-6 rounded-sm flex items-center justify-center text-xs font-bold"
                style={{ background: 'var(--fg)', color: 'var(--bg)' }}>N</span>
              NEXUS
            </div>
            <p className="text-sm opacity-40 leading-relaxed">
              Building the next generation of web technology.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <div className="font-mono text-xs opacity-40 uppercase tracking-widest">Navigation</div>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm opacity-50 hover:opacity-100 transition-opacity">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Status */}
          <div className="space-y-3">
            <div className="font-mono text-xs opacity-40 uppercase tracking-widest">System</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="opacity-50">All systems operational</span>
              </div>
              <div className="font-mono text-xs opacity-30">Build: v2.0.0</div>
              <div className="font-mono text-xs opacity-30">Stack: Next.js + Tailwind</div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: 'var(--border)' }}>
          <span className="font-mono text-xs opacity-20">© 2025 NEXUS Corp. All rights reserved.</span>
          <span className="font-mono text-xs opacity-20">Built with Next.js — Demo Day 2025</span>
        </div>
      </div>
    </footer>
  );
}
