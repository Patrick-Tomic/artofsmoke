import { useState } from 'react'

const filters = ['All', 'Water Pipes', 'Scientific Glass', 'Vaporizers', 'Delta 8', 'Hookah', 'Accessories']

const products = [
  {
    id: 1,
    name: 'Beaker Bong — 12"',
    category: 'Water Pipes',
    price: 79.99,
    badge: 'Best Seller',
    badgeColor: 'bg-white text-neutral-950',
    emoji: '💧',
    description: 'Thick borosilicate beaker base with ice pinches. Classic and reliable.',
  },
  {
    id: 2,
    name: 'Mini Dab Rig',
    category: 'Water Pipes',
    price: 64.99,
    badge: null,
    emoji: '🧪',
    description: 'Compact rig with quartz banger. Perfect for concentrates on the go.',
  },
  {
    id: 3,
    name: 'Honeycomb Percolator Bong',
    category: 'Water Pipes',
    price: 119.99,
    badge: 'New',
    badgeColor: 'bg-neutral-200 text-neutral-950',
    emoji: '🌊',
    description: 'Dual honeycomb discs for ultra-smooth, cool hits every time.',
  },
  {
    id: 4,
    name: 'Heady Spoon — Hand Blown',
    category: 'Scientific Glass',
    price: 89.99,
    badge: 'Gallery Piece',
    badgeColor: 'bg-neutral-800 text-neutral-200 border border-neutral-600',
    emoji: '🎨',
    description: 'One-of-a-kind fumed glass spoon by a local Tampa glass artist.',
  },
  {
    id: 5,
    name: 'Wig Wag Chillum',
    category: 'Scientific Glass',
    price: 54.99,
    badge: 'Gallery Piece',
    badgeColor: 'bg-neutral-800 text-neutral-200 border border-neutral-600',
    emoji: '🌀',
    description: 'Stunning wig wag patterned one-hitter. A functional art piece.',
  },
  {
    id: 6,
    name: 'Collab Rig — Borosilicate',
    category: 'Scientific Glass',
    price: 199.99,
    badge: 'Limited',
    badgeColor: 'bg-neutral-300 text-neutral-950',
    emoji: '✨',
    description: 'Collaboration piece from two glass artists. Display-worthy.',
  },
  {
    id: 7,
    name: 'Portable Vape — Precision',
    category: 'Vaporizers',
    price: 179.99,
    badge: 'Top Rated',
    badgeColor: 'bg-neutral-700 text-white',
    emoji: '⚡',
    description: 'Precise temp control. Long battery life. Staff favorite.',
  },
  {
    id: 8,
    name: 'Desktop Volcano Classic',
    category: 'Vaporizers',
    price: 599.99,
    badge: 'Premium',
    badgeColor: 'bg-neutral-600 text-white',
    emoji: '🌋',
    description: 'The gold standard in desktop vaporization. Ask our staff for a demo.',
  },
  {
    id: 9,
    name: 'Delta 8 Gummies — 25mg',
    category: 'Delta 8',
    price: 24.99,
    badge: 'Best Seller',
    badgeColor: 'bg-white text-neutral-950',
    emoji: '🌿',
    description: 'Hemp-derived Delta 8 THC gummies. Lab-tested, trusted brands only.',
  },
  {
    id: 10,
    name: 'Delta 8 Disposable Vape',
    category: 'Delta 8',
    price: 34.99,
    badge: 'New',
    badgeColor: 'bg-neutral-200 text-neutral-950',
    emoji: '💨',
    description: '2g Delta 8 disposable. Multiple strains available in store.',
  },
  {
    id: 11,
    name: 'Egyptian Hookah — 32"',
    category: 'Hookah',
    price: 89.99,
    badge: null,
    emoji: '🌀',
    description: 'Traditional Egyptian-style hookah with wide-gauge stem and clay bowl.',
  },
  {
    id: 12,
    name: 'Shisha Tobacco Bundle',
    category: 'Hookah',
    price: 29.99,
    badge: 'Bundle',
    badgeColor: 'bg-neutral-500 text-white',
    emoji: '🍃',
    description: '3 flavors of premium shisha + natural coals. Great starter pack.',
  },
  {
    id: 13,
    name: 'Aerospace 4-Piece Grinder',
    category: 'Accessories',
    price: 44.99,
    badge: null,
    emoji: '⚙️',
    description: 'CNC-machined aluminum with kief catcher and scraper included.',
  },
  {
    id: 14,
    name: 'UV Stash Jar Set (3pk)',
    category: 'Accessories',
    price: 19.99,
    badge: null,
    emoji: '🫙',
    description: 'UV-blocking glass jars to preserve freshness and potency.',
  },
  {
    id: 15,
    name: 'Rewards Program',
    category: 'Accessories',
    price: 0,
    badge: 'Free',
    badgeColor: 'bg-white text-neutral-950',
    emoji: '🎁',
    description: 'Ask us about our loyalty rewards program. Earn points on every purchase.',
  },
  {
    id: 16,
    name: 'Glass Cleaning Kit',
    category: 'Accessories',
    price: 14.99,
    badge: null,
    emoji: '✨',
    description: 'Formula 420 + pipe cleaners + plugs. Everything for a deep clean.',
  },
]

export default function FeaturedProducts() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All' ? products : products.filter((p) => p.category === activeFilter)

  return (
    <section id="products" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-neutral-500 text-xs font-bold tracking-widest uppercase">In-Store</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white">The Gallery</h2>
          <p className="mt-4 text-neutral-600 max-w-lg mx-auto">
            A curated showcase of what you'll find at 2814 E Bearss Ave. Stop in — our staff will help you find exactly what you're looking for.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                activeFilter === f
                  ? 'bg-white text-neutral-950'
                  : 'border border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col rounded-2xl border border-neutral-800 bg-neutral-950 hover:border-neutral-600 transition-all duration-300 overflow-hidden"
            >
              {/* Thumb */}
              <div className="relative flex items-center justify-center h-40 bg-gradient-to-br from-neutral-800 to-neutral-900 text-5xl select-none">
                {product.emoji}
                {product.badge && (
                  <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${product.badgeColor}`}>
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="flex flex-col flex-1 p-4">
                <span className="text-neutral-600 text-[10px] font-bold tracking-widest uppercase mb-1">
                  {product.category}
                </span>
                <h3 className="text-white font-bold text-sm mb-1 group-hover:text-neutral-300 transition-colors leading-tight">
                  {product.name}
                </h3>
                <p className="text-neutral-600 text-xs leading-relaxed flex-1">{product.description}</p>
                <div className="flex items-center justify-between mt-4">
                  {product.price > 0 ? (
                    <span className="text-white font-black text-base">${product.price.toFixed(2)}</span>
                  ) : (
                    <span className="text-neutral-300 font-black text-base">Free</span>
                  )}
                  <a
                    href="#contact"
                    className="px-3 py-1.5 rounded-full bg-neutral-800 hover:bg-white border border-neutral-700 hover:border-white text-neutral-400 hover:text-neutral-950 text-[10px] font-bold tracking-wider uppercase transition-all"
                  >
                    Ask Us
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-neutral-600 text-sm">
            This is just a sample.{' '}
            <a href="#contact" className="text-neutral-400 hover:text-white transition-colors font-medium">
              Visit us in store
            </a>{' '}
            or call{' '}
            <a href="tel:+18135588602" className="text-neutral-400 hover:text-white transition-colors font-medium">
              (813) 558-8602
            </a>{' '}
            for our full inventory.
          </p>
        </div>
      </div>
    </section>
  )
}
