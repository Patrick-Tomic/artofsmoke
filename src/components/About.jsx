const values = [
  {
    icon: '🎨',
    title: 'Art Gallery',
    description:
      'We treat glass like what it is — art. Every piece is curated for its craftsmanship, not just function.',
  },
  {
    icon: '🧠',
    title: 'Expert Staff',
    description:
      'Erin, Ryan, Jocelyn, and the whole crew are here to guide you — no pressure, just knowledge.',
  },
  {
    icon: '✨',
    title: 'Always Clean & Stocked',
    description:
      'Our customers say it every time: organized, spotless, and packed with the good stuff.',
  },
  {
    icon: '🏆',
    title: 'Loyalty Rewards',
    description:
      'Our rewards program means every visit puts you closer to something great. Ask us about it.',
  },
]

const reviews = [
  {
    name: 'Google Reviewer',
    stars: 5,
    quote: 'The employees here are so incredibly nice. 10/10 recommended.',
  },
  {
    name: 'Google Reviewer',
    stars: 5,
    quote: 'Absolutely best shop in town since it opened. Always clean and well stocked. The staff is always helpful and kind.',
  },
  {
    name: 'Google Reviewer',
    stars: 5,
    quote: "Their pieces are to die for. Extremely helpful and knowledgeable — especially for newcomers.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-neutral-500 text-xs font-bold tracking-widest uppercase">Our Story</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-black text-white leading-tight">
              Tampa's Gallery <br />
              <span className="text-neutral-400">for Smoke Culture</span>
            </h2>
            <p className="mt-6 text-neutral-500 leading-relaxed">
              Since 2015, Art of Smoke Gallery & Smokeshop has been more than a store on Bearss Ave — it's been a
              gathering place for Tampa's smoke culture. We opened with a simple idea: treat every pipe, rig,
              and piece like the art it is.
            </p>
            <p className="mt-4 text-neutral-500 leading-relaxed">
              We carry water pipes, scientific glass from the best makers, hookahs, vaporizers, Delta 8
              and hemp products, disposables, and all the accessories you need. But what sets us apart is
              the people — our staff genuinely loves this stuff and it shows.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { number: '2015', label: 'Founded' },
                { number: '4.9★', label: '701+ Reviews' },
                { number: 'Open Late', label: 'Until Midnight' },
              ].map((item) => (
                <div key={item.label} className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/40 text-center">
                  <p className="text-lg font-black text-white leading-tight">{item.number}</p>
                  <p className="text-[10px] text-neutral-600 uppercase tracking-widest mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            <a
              href="tel:+18135588602"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-neutral-200 text-neutral-950 font-bold tracking-wider uppercase text-sm transition-all hover:scale-105"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call Us: (813) 558-8602
            </a>
          </div>

          {/* Right — values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/50 hover:border-neutral-600 transition-colors"
              >
                <span className="text-3xl">{v.icon}</span>
                <h3 className="mt-3 text-white font-bold">{v.title}</h3>
                <p className="mt-2 text-neutral-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <span className="text-neutral-500 text-xs font-bold tracking-widest uppercase">Reviews</span>
            <h2 className="mt-3 text-3xl font-black text-white">
              4.9 Stars · 701+ Reviews
            </h2>
            <p className="mt-2 text-neutral-600 text-sm">What Tampa says about us.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/40 flex flex-col"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: review.stars }).map((_, j) => (
                    <span key={j} className="text-white">★</span>
                  ))}
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed italic flex-1">"{review.quote}"</p>
                <div className="flex items-center gap-2 mt-5">
                  <div className="w-7 h-7 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-neutral-600 text-xs font-medium">{review.name}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://www.yelp.com/biz/art-of-smoke-tampa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-neutral-600 hover:text-white text-sm transition-colors"
            >
              Read all reviews on Yelp →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
