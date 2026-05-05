import { useState } from 'react'

const hours = [
  { day: 'Monday', time: '10:00 AM – 12:00 AM' },
  { day: 'Tuesday', time: '10:00 AM – 12:00 AM' },
  { day: 'Wednesday', time: '10:00 AM – 12:00 AM' },
  { day: 'Thursday', time: '10:00 AM – 12:00 AM' },
  { day: 'Friday', time: '10:00 AM – 12:00 AM' },
  { day: 'Saturday', time: '10:00 AM – 12:00 AM' },
  { day: 'Sunday', time: '10:00 AM – 11:00 PM' },
]

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-neutral-500 text-xs font-bold tracking-widest uppercase">Find Us</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white">Visit the Shop</h2>
          <p className="mt-4 text-neutral-600 max-w-md mx-auto">
            We're on Bearss Ave in Tampa — come in, browse the gallery, and let our staff help you find the perfect piece.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-7">
            {/* Address */}
            <a
              href="https://maps.google.com/?q=2814+E+Bearss+Ave+Tampa+FL+33613"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 group"
            >
              <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                <svg className="w-5 h-5 text-neutral-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold mb-0.5 group-hover:text-neutral-300 transition-colors">Address</h3>
                <p className="text-neutral-500 text-sm">2814 E Bearss Ave</p>
                <p className="text-neutral-500 text-sm">Tampa, FL 33613</p>
                <p className="text-neutral-500 text-xs mt-1 font-medium group-hover:text-neutral-300 transition-colors">Get Directions →</p>
              </div>
            </a>

            {/* Phone */}
            <a href="tel:+18135588602" className="flex gap-4 group">
              <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                <svg className="w-5 h-5 text-neutral-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold mb-0.5 group-hover:text-neutral-300 transition-colors">Phone</h3>
                <p className="text-neutral-500 text-sm group-hover:text-neutral-300 transition-colors">(813) 558-8602</p>
              </div>
            </a>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                <svg className="w-5 h-5 text-neutral-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold mb-3">Hours</h3>
                <div className="space-y-1.5">
                  {hours.map((h) => (
                    <div
                      key={h.day}
                      className={`flex justify-between text-sm ${h.day === today ? 'text-white font-semibold' : 'text-neutral-600'}`}
                    >
                      <span className="flex items-center gap-1.5">
                        {h.day === today && <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />}
                        {h.day}
                      </span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/artofsmokegallery/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-neutral-700 hover:border-neutral-500 bg-neutral-900 hover:bg-neutral-800 transition-colors group"
            >
              <svg className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <div>
                <p className="text-white text-sm font-semibold group-hover:text-neutral-200 transition-colors">Art of Smoke Gallery</p>
                <p className="text-neutral-600 text-xs">Follow us on Facebook</p>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-8">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
                <div className="w-16 h-16 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-3xl">
                  ✅
                </div>
                <h3 className="text-white text-xl font-bold">Message Sent!</h3>
                <p className="text-neutral-500 text-sm max-w-xs">
                  We'll get back to you as soon as possible. Or give us a call at{' '}
                  <a href="tel:+18135588602" className="text-white hover:text-neutral-300 transition-colors">(813) 558-8602</a>.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}
                  className="mt-2 px-5 py-2 rounded-full border border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-white font-bold text-xl mb-2">Send Us a Message</h3>
                <p className="text-neutral-600 text-sm mb-6">
                  Have a question about a product or want to check on availability? We're happy to help.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 placeholder-neutral-600 text-sm focus:outline-none focus:border-neutral-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 placeholder-neutral-600 text-sm focus:outline-none focus:border-neutral-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="What can we help you with?"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 placeholder-neutral-600 text-sm focus:outline-none focus:border-neutral-500 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 font-bold tracking-wider uppercase text-sm transition-all hover:scale-[1.01]"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-12 rounded-2xl border border-neutral-800 overflow-hidden h-64 bg-neutral-900 flex items-center justify-center">
          <a
            href="https://maps.google.com/?q=2814+E+Bearss+Ave+Tampa+FL+33613"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 text-neutral-600 hover:text-white transition-colors"
          >
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-semibold">2814 E Bearss Ave, Tampa, FL 33613</span>
            <span className="text-xs tracking-widest uppercase">Open in Google Maps →</span>
          </a>
        </div>
      </div>
    </section>
  )
}
