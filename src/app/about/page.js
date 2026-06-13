const TEAM = [
  { name: 'Alex Chen', role: 'Founder & CEO', handle: '@alexc', skill: 'React, Next.js' },
  { name: 'Maria Kim', role: 'Lead Designer', handle: '@mariak', skill: 'Figma, CSS' },
  { name: 'Dev Patel', role: 'Backend Engineer', handle: '@devp', skill: 'Node.js, Postgres' },
];

const TIMELINE = [
  { year: '2023', event: 'Company founded in a garage with $0 and a dream.' },
  { year: '2024', event: 'Raised seed round. Hired first engineers.' },
  { year: 'Q1 2025', event: 'Launched v1.0. 500 users on day one.' },
  { year: 'Q3 2025', event: 'Reached 3,000 users. Expanded to 14 countries.' },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-24">

      {/* Header */}
      <div className="max-w-2xl space-y-6">
        <div className="font-mono text-xs opacity-40 uppercase tracking-widest">About NEXUS</div>
        <h1 className="text-5xl md:text-6xl font-black leading-tight">
          We build tools<br />for builders.
        </h1>
        <p className="text-lg opacity-50 leading-relaxed">
          NEXUS is a technology startup focused on shipping high-quality web products.
          We believe great software should be fast, accessible, and beautiful.
        </p>
      </div>

      {/* Big quote */}
      <div className="border-l-2 pl-8 py-2 space-y-2" style={{ borderColor: 'var(--fg)' }}>
        <blockquote className="text-2xl md:text-3xl font-light opacity-80 italic">
          "Ship fast. Break nothing. Learn everything."
        </blockquote>
        <cite className="font-mono text-xs opacity-30 not-italic">— NEXUS Engineering Principles</cite>
      </div>

      {/* Timeline */}
      <div className="space-y-8">
        <div className="font-mono text-xs opacity-40 uppercase tracking-widest">Timeline</div>
        <div className="space-y-0">
          {TIMELINE.map(({ year, event }, i) => (
            <div key={year} className="flex gap-8 group">
              <div className="flex flex-col items-center">
                <div className="w-px flex-1" style={{ background: i === 0 ? 'transparent' : 'var(--border)' }} />
                <div className="w-2 h-2 rounded-full my-2 flex-shrink-0" style={{ background: 'var(--fg)' }} />
                <div className="w-px flex-1" style={{ background: i === TIMELINE.length - 1 ? 'transparent' : 'var(--border)' }} />
              </div>
              <div className="pb-8 pt-0 space-y-1">
                <div className="font-mono text-xs opacity-40">{year}</div>
                <p className="opacity-70">{event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="space-y-8">
        <div className="font-mono text-xs opacity-40 uppercase tracking-widest">Team</div>
        <div className="grid md:grid-cols-3 gap-px" style={{ background: 'var(--border)' }}>
          {TEAM.map(({ name, role, handle, skill }) => (
            <div key={name} className="p-8 space-y-4 tech-card" style={{ background: 'var(--bg)' }}>
              {/* Avatar placeholder */}
              <div className="w-12 h-12 rounded-sm flex items-center justify-center font-mono font-bold"
                style={{ background: 'var(--card)', color: 'var(--fg)', border: '1px solid var(--border)' }}>
                {name[0]}
              </div>
              <div>
                <div className="font-bold">{name}</div>
                <div className="font-mono text-xs opacity-40">{role}</div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs opacity-30">{handle}</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded-sm"
                  style={{ background: 'var(--card)', color: 'var(--muted)', border: '1px solid var(--border)' }}>
                  {skill}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
