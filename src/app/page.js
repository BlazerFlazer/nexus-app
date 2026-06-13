import Hero3D from '../components/Hero3D';
import ImageCarousel from '../components/ImageCarousel';

const FEATURES = [
  { icon: '⚡', title: 'Blazing Fast', desc: 'Server-side rendering and static generation for maximum performance.' },
  { icon: '🎨', title: 'Beautiful UI', desc: 'Pixel-perfect design system powered by Tailwind CSS.' },
  { icon: '🔒', title: 'Secure', desc: 'Built-in authentication and encrypted data pipelines.' },
  { icon: '📱', title: 'Responsive', desc: 'Works flawlessly on every screen size and device.' },
  { icon: '🌐', title: 'Global CDN', desc: 'Edge-optimized delivery across 200+ locations worldwide.' },
  { icon: '🔧', title: 'Modular', desc: 'Component-driven architecture that scales with your team.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero3D />

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-16">
          <div className="font-mono text-xs opacity-40 uppercase tracking-widest mb-3">What we offer</div>
          <h2 className="text-3xl md:text-4xl font-black">Core capabilities.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-px" style={{ background: 'var(--border)' }}>
          {FEATURES.map(({ icon, title, desc }) => (
            <div key={title} className="tech-card p-8 space-y-3" style={{ background: 'var(--bg)' }}>
              <div className="text-2xl">{icon}</div>
              <div className="font-mono font-bold text-sm uppercase tracking-wide">{title}</div>
              <p className="text-sm opacity-50 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Milestones with Carousel */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-12">
          <div className="font-mono text-xs opacity-40 uppercase tracking-widest mb-3">Our journey</div>
          <h2 className="text-3xl md:text-4xl font-black">Milestones.</h2>
        </div>
        <ImageCarousel />
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="border rounded-sm p-12 text-center space-y-6 grid-bg"
          style={{ borderColor: 'var(--border)' }}>
          <h2 className="text-3xl font-black">Ready to build?</h2>
          <p className="opacity-50 max-w-md mx-auto">
            Join thousands of developers shipping faster with NEXUS.
          </p>
          <div className="flex justify-center gap-4">
            <a href="/contact"
              className="px-8 py-3 font-mono text-sm font-bold rounded-sm transition-opacity hover:opacity-70"
              style={{ background: 'var(--fg)', color: 'var(--bg)' }}>
              Get Started →
            </a>
            <a href="/projects"
              className="px-8 py-3 font-mono text-sm border rounded-sm transition-opacity hover:opacity-70"
              style={{ borderColor: 'var(--fg)' }}>
              See Projects
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
