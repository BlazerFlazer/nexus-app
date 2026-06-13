const POSTS = [
  {
    slug: 'why-nextjs',
    title: 'Why we chose Next.js for everything',
    date: 'May 12, 2025',
    tag: 'Engineering',
    readTime: '4 min',
    excerpt: 'SSR, file-based routing, and the App Router changed how we build. Here is what we learned after shipping six products.',
  },
  {
    slug: 'design-system',
    title: 'Building a design system from scratch in 2 weeks',
    date: 'Apr 28, 2025',
    tag: 'Design',
    readTime: '6 min',
    excerpt: 'How we defined tokens, built components, and wrote docs simultaneously without losing our minds.',
  },
  {
    slug: 'tailwind-tips',
    title: '10 Tailwind CSS tricks we use every day',
    date: 'Apr 10, 2025',
    tag: 'CSS',
    readTime: '3 min',
    excerpt: 'From arbitrary values to JIT utilities — the tricks that made our CSS 60% smaller.',
  },
  {
    slug: 'auth-guide',
    title: 'JWT vs. Sessions: what we chose and why',
    date: 'Mar 22, 2025',
    tag: 'Security',
    readTime: '5 min',
    excerpt: 'A deep-dive into our authentication architecture and the trade-offs we made along the way.',
  },
];

const TAG_STYLES = {
  Engineering: 'border-blue-500 text-blue-500',
  Design: 'border-purple-500 text-purple-500',
  CSS: 'border-pink-500 text-pink-500',
  Security: 'border-orange-500 text-orange-500',
};

export default function Blog() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-12">
      <div className="space-y-4">
        <div className="font-mono text-xs opacity-40 uppercase tracking-widest">Knowledge base</div>
        <h1 className="text-5xl font-black">Blog.</h1>
        <p className="opacity-50">Engineering notes, design breakdowns, and lessons learned.</p>
      </div>

      {/* Featured post */}
      <div className="border rounded-sm p-10 grid-bg tech-card cursor-pointer"
        style={{ borderColor: 'var(--border)' }}>
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2 py-0.5 border rounded-sm border-blue-500 text-blue-500">
              Featured
            </span>
            <span className="font-mono text-xs opacity-30">May 12, 2025 · 4 min read</span>
          </div>
          <h2 className="text-3xl font-black">Why we chose Next.js for everything</h2>
          <p className="opacity-50 leading-relaxed">
            SSR, file-based routing, and the App Router changed how we build. Here is what we learned after shipping six products with Next.js.
          </p>
          <span className="font-mono text-sm opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
            Read more →
          </span>
        </div>
      </div>

      {/* Post list */}
      <div className="space-y-0 divide-y" style={{ borderColor: 'var(--border)' }}>
        {POSTS.slice(1).map(({ slug, title, date, tag, readTime, excerpt }) => (
          <div key={slug} className="py-8 flex flex-col md:flex-row gap-6 md:gap-12 tech-card cursor-pointer group">
            <div className="md:w-36 flex-shrink-0 space-y-1">
              <div className="font-mono text-xs opacity-30">{date}</div>
              <div className="font-mono text-xs opacity-30">{readTime} read</div>
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                <span className={`font-mono text-xs px-2 py-0.5 border rounded-sm ${TAG_STYLES[tag] || ''}`}>
                  {tag}
                </span>
              </div>
              <h2 className="text-xl font-bold group-hover:opacity-70 transition-opacity">{title}</h2>
              <p className="text-sm opacity-50 leading-relaxed">{excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
