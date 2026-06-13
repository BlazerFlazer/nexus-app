const PROJECTS = [
  {
    id: '01',
    name: 'NexusAuth',
    status: 'Live',
    stack: ['Next.js', 'JWT', 'Postgres'],
    desc: 'Secure authentication system with OAuth, 2FA, and session management.',
    year: '2025',
  },
  {
    id: '02',
    name: 'FlowBoard',
    status: 'Live',
    stack: ['React', 'Node.js', 'WebSockets'],
    desc: 'Real-time project management board with drag-and-drop and live collaboration.',
    year: '2025',
  },
  {
    id: '03',
    name: 'PulseUI',
    status: 'Beta',
    stack: ['React', 'Tailwind', 'Storybook'],
    desc: 'Design system and component library used across all NEXUS products.',
    year: '2024',
  },
  {
    id: '04',
    name: 'DataStream',
    status: 'In Progress',
    stack: ['Next.js', 'Prisma', 'Charts'],
    desc: 'Analytics dashboard with real-time data visualization and export tools.',
    year: '2025',
  },
  {
    id: '05',
    name: 'NexusCMS',
    status: 'Beta',
    stack: ['Next.js', 'MDX', 'S3'],
    desc: 'Headless CMS with Markdown support, media management, and API-first approach.',
    year: '2025',
  },
  {
    id: '06',
    name: 'ShipKit',
    status: 'Coming Soon',
    stack: ['Next.js', 'Stripe', 'Supabase'],
    desc: 'Complete SaaS boilerplate with billing, auth, and team management pre-built.',
    year: '2025',
  },
];

const STATUS_COLORS = {
  'Live': 'bg-green-500',
  'Beta': 'bg-yellow-500',
  'In Progress': 'bg-blue-500',
  'Coming Soon': 'bg-neutral-500',
};

export default function Projects() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-12">
      <div className="space-y-4">
        <div className="font-mono text-xs opacity-40 uppercase tracking-widest">Our work</div>
        <h1 className="text-5xl font-black">Projects.</h1>
        <p className="opacity-50 max-w-lg">
          Six products built from scratch using Next.js, React, and modern web tooling.
        </p>
      </div>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 gap-px" style={{ background: 'var(--border)' }}>
        {PROJECTS.map(({ id, name, status, stack, desc, year }) => (
          <div key={id} className="tech-card p-8 group cursor-pointer space-y-4"
            style={{ background: 'var(--bg)' }}>
            <div className="flex items-start justify-between">
              <div className="font-mono text-xs opacity-20">{id}</div>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${STATUS_COLORS[status]}`} />
                <span className="font-mono text-xs opacity-40">{status}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-black group-hover:opacity-70 transition-opacity">{name}</h2>
              <p className="text-sm opacity-50 leading-relaxed">{desc}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-2 flex-wrap">
                {stack.map((s) => (
                  <span key={s} className="font-mono text-xs px-2 py-0.5 rounded-sm"
                    style={{ background: 'var(--card)', color: 'var(--muted)', border: '1px solid var(--border)' }}>
                    {s}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs opacity-20">{year}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
