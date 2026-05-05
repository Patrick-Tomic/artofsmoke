const categories = [
  {
    icon: '💧',
    title: 'Water Pipes',
    description: 'Bongs, beakers, and dab rigs. Hand-selected scientific and heady glass.',
    tag: 'Most Popular',
  },
  {
    icon: '🔬',
    title: 'Scientific Glass',
    description: 'Gallery-quality borosilicate pieces from top artists and glass blowers.',
    tag: 'Curated Art',
  },
  {
    icon: '🌀',
    title: 'Hookah',
    description: 'Premium hookahs, shisha tobacco, coals, and all hookah accessories.',
    tag: null,
  },
  {
    icon: '⚡',
    title: 'Vaporizers',
    description: 'Portable and desktop vapes. Expert advice for every lifestyle and budget.',
    tag: null,
  },
  {
    icon: '🌿',
    title: 'Delta 8 & Hemp',
    description: 'Delta 8 THC, CBD, and hemp-derived products from trusted brands.',
    tag: 'New Arrivals',
  },
  {
    icon: '💨',
    title: 'Disposables',
    description: 'Vape disposables and cartridges — wide selection, great prices.',
    tag: null,
  },
  {
    icon: '🌀',
    title: 'Rolling Supplies',
    description: 'Papers, wraps, tips, trays, and everything you need to roll up.',
    tag: null,
  },
  {
    icon: '🎁',
    title: 'Accessories',
    description: 'Grinders, stash jars, lighters, cleaning supplies, and gift sets.',
    tag: null,
  },
]

export default function Categories() {
  return (
    <section id="shop" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-neutral-500 text-xs font-bold tracking-widest uppercase">What We Carry</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white">Shop by Category</h2>
          <p className="mt-4 text-neutral-600 max-w-lg mx-auto">
            From everyday essentials to one-of-a-kind glass art — we carry it all under one roof on Bearss Ave.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href="#products"
              className="group relative p-5 rounded-2xl border border-neutral-800 bg-neutral-900/40 hover:border-neutral-600 hover:bg-neutral-800/40 transition-all duration-300"
            >
              {cat.tag && (
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-400 text-[10px] font-bold tracking-wider uppercase">
                  {cat.tag}
                </span>
              )}
              <div className="text-3xl mb-3">{cat.icon}</div>
              <h3 className="text-white font-bold text-sm mb-1 group-hover:text-neutral-200 transition-colors leading-tight">
                {cat.title}
              </h3>
              <p className="text-neutral-600 text-xs leading-relaxed">{cat.description}</p>
              <div className="mt-3 text-neutral-500 text-xs font-semibold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                Explore →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
