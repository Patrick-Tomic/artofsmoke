import logo from '../assets/logo.jpg'

const shopLinks = [
  'Water Pipes', 'Scientific Glass', 'Hookah', 'Vaporizers', 'Delta 8 & Hemp', 'Disposables', 'Rolling Supplies', 'Accessories',
]

const infoLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Loyalty Rewards', href: '#contact' },
  { label: 'Facebook', href: 'https://www.facebook.com/artofsmokegallery/', external: true },
  { label: 'Yelp Reviews', href: 'https://www.yelp.com/biz/art-of-smoke-tampa', external: true },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img src={logo} alt="Art of Smoke logo" className="w-8 h-8 rounded-full object-cover ring-1 ring-neutral-700" />
              <div className="leading-tight">
                <span className="block text-sm font-black tracking-widest uppercase text-white">Art of Smoke</span>
                <span className="block text-[10px] tracking-widest uppercase text-neutral-600">Gallery & Smokeshop</span>
              </div>
            </div>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Tampa's premier gallery smoke shop. Curated glass art, expert staff, open late every day.
            </p>
            <div className="mt-5 space-y-2">
              <a
                href="https://maps.google.com/?q=2814+E+Bearss+Ave+Tampa+FL+33613"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
              >
                <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                2814 E Bearss Ave, Tampa, FL 33613
              </a>
              <a
                href="tel:+18135588602"
                className="flex items-center gap-2 text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                (813) 558-8602
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Shop</h4>
            <ul className="space-y-2">
              {shopLinks.map((item) => (
                <li key={item}>
                  <a href="#shop" className="text-neutral-600 hover:text-neutral-300 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Info</h4>
            <ul className="space-y-2">
              {infoLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="text-neutral-600 hover:text-neutral-300 text-sm transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Hours</h4>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-neutral-600">
                <span>Mon – Sat</span>
                <span className="text-neutral-400">10am – 12am</span>
              </div>
              <div className="flex justify-between text-xs text-neutral-600">
                <span>Sunday</span>
                <span className="text-neutral-400">10am – 11pm</span>
              </div>
            </div>
            <div className="mt-5 p-3 rounded-xl bg-neutral-900 border border-neutral-800">
              <p className="text-white text-xs font-bold">Open Late Every Day</p>
              <p className="text-neutral-600 text-xs mt-0.5">Until midnight Mon–Sat</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-6 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-700">
          <p>© {year} Art of Smoke Gallery & Smokeshop · Tampa, FL</p>
          <p className="font-medium text-neutral-600">Must be 18+ · Please consume responsibly.</p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/artofsmokegallery/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-400 transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://www.yelp.com/biz/art-of-smoke-tampa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-400 transition-colors"
            >
              Yelp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
