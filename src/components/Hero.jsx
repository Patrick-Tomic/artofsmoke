export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col overflow-hidden"
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-neutral-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,_rgba(255,255,255,0.04)_0%,_transparent_70%)]" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-white/3 blur-3xl" />

      {/* Main content — grows to fill space, padded away from navbar */}
      <div className="relative z-10 flex-1 flex items-center justify-center pt-24 pb-8 px-6">
        <div className="w-full max-w-5xl text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-neutral-700 bg-neutral-900/60 text-neutral-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
            <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Tampa, FL — Est. 2015
          </span>

          {/* Headline */}
          <h1 className="font-black tracking-tight leading-none mb-3">
            <span className="block text-white text-4xl sm:text-5xl md:text-7xl lg:text-8xl">
              Art of Smoke
            </span>
            <span className="block text-neutral-400 font-light uppercase mt-2 text-base sm:text-2xl md:text-3xl lg:text-4xl tracking-[0.15em] sm:tracking-[0.25em] md:tracking-[0.3em]">
              Gallery & Smokeshop
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-neutral-500 text-sm sm:text-base md:text-lg leading-relaxed mt-4 mb-7">
            Tampa's premier destination for curated glass art, water pipes, vaporizers, hookah, Delta 8, and premium smoking accessories — open late, every day.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#products"
              className="px-7 py-3 rounded-full bg-white hover:bg-neutral-200 text-neutral-950 font-bold tracking-wider uppercase text-sm transition-all hover:scale-105 shadow-lg shadow-white/10"
            >
              Browse the Gallery
            </a>
            <a
              href="tel:+18135588602"
              className="px-7 py-3 rounded-full border border-neutral-700 hover:border-neutral-400 text-neutral-400 hover:text-white font-medium tracking-wider uppercase text-sm transition-all"
            >
              (813) 558-8602
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-10 sm:mt-14 grid grid-cols-3 gap-4 max-w-sm sm:max-w-none sm:flex sm:items-center sm:justify-center sm:gap-12 mx-auto">
            <div className="text-center">
              <p className="text-xl sm:text-3xl font-black text-white">4.9★</p>
              <p className="text-[10px] sm:text-xs text-neutral-600 uppercase tracking-widest mt-1">701+ Reviews</p>
            </div>
            <div className="hidden sm:block w-px h-10 bg-neutral-800" />
            <div className="text-center">
              <p className="text-xl sm:text-3xl font-black text-white">Est. 2015</p>
              <p className="text-[10px] sm:text-xs text-neutral-600 uppercase tracking-widest mt-1">Serving Tampa</p>
            </div>
            <div className="hidden sm:block w-px h-10 bg-neutral-800" />
            <div className="text-center">
              <p className="text-xl sm:text-3xl font-black text-white">Open Late</p>
              <p className="text-[10px] sm:text-xs text-neutral-600 uppercase tracking-widest mt-1">Until Midnight</p>
            </div>
          </div>
        </div>
      </div>

      {/* Address strip — sits naturally at the bottom, no overlap */}
      <div className="relative z-10 border-t border-neutral-800/60 bg-neutral-950/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 text-[11px] sm:text-xs text-neutral-600 tracking-wide">
          <a
            href="https://maps.google.com/?q=2814+E+Bearss+Ave+Tampa+FL+33613"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-neutral-400 transition-colors"
          >
            <svg className="w-3 h-3 text-neutral-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            2814 E Bearss Ave, Tampa, FL 33613
          </a>
          <span className="hidden sm:block text-neutral-800">|</span>
          <a href="tel:+18135588602" className="flex items-center gap-1.5 hover:text-neutral-400 transition-colors">
            <svg className="w-3 h-3 text-neutral-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            (813) 558-8602
          </a>
          <span className="hidden sm:block text-neutral-800">|</span>
          <span className="hidden sm:flex items-center gap-1.5">
            <svg className="w-3 h-3 text-neutral-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Mon–Sat: 10am–12am &nbsp;|&nbsp; Sun: 10am–11pm
          </span>
        </div>
      </div>
    </section>
  )
}
