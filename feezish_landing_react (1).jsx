import React from "react";

// FeezishLanding.react.jsx
// Single-file React + Tailwind component for the Feezish landing page
// - TailwindCSS classes assumed available in the project
// - Replace placeholder images in /public (e.g. /images/honey-new.jpg, /images/product-1.jpg)

export default function FeezishLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E7] to-[#FFF3E2] text-[#5A4632] antialiased">
      {/* Sticky Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm bg-white/60 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F6C76B] to-[#F0A54D] flex items-center justify-center shadow-inner">
              {/* simple honey-drop icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C12 2 15 6 15 9a3 3 0 11-6 0C9 6 12 2 12 2z" fill="#fff" />
                <path d="M6 13c0 3.866 3.582 7 6 7s6-3.134 6-7a6 6 0 00-12 0z" fill="#fff"/>
              </svg>
            </div>
            <span className="font-semibold text-lg">Feezish</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#products" className="hover:underline">Products</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="hover:underline">Contact</a>
            <a href="#shop" className="ml-2 inline-block px-4 py-2 rounded-full font-medium bg-gradient-to-r from-[#F6C76B] to-[#F0A54D] text-white shadow-md hover:scale-[1.02] transition-transform">Shop Now</a>
          </nav>

          {/* mobile menu button */}
          <div className="md:hidden">
            <button className="p-2 rounded-md bg-white/40">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="#5A4632" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Welcome Banner */}
      <section id="home" className="pt-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#F6C76B]/30 to-[#FFF3E2] shadow-lg">
            {/* background honeycomb image - replace with your file */}
            <div className="absolute inset-0 -z-10" aria-hidden>
              <img src="/images/honey-new.jpg" alt="honey background" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FFF8E7]/70" />
            </div>

            {/* animated bees + splashes (svg + css animations defined below) */}
            <div className="relative p-12 md:p-20 flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/2">
                <h1 className="text-5xl md:text-7xl font-serif leading-tight text-[#C48E40] drop-shadow-sm">Glow Naturally<br/>with Milk & Honey</h1>
                <p className="mt-6 text-lg max-w-xl">Nourish your skin with nature's most soothing blend. Crafted with pure milk essence and golden honey for a soft, radiant glow.</p>

                <div className="mt-8 flex gap-4">
                  <a href="#products" className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-[#F6C76B] to-[#F0A54D] text-white font-medium shadow-md">Explore Products</a>
                  <a href="#shop" className="inline-block px-6 py-3 rounded-full border-2 border-[#F0A54D] text-[#5A4632] bg-white/60 hover:backdrop-blur-sm">Shop Now</a>
                </div>
              </div>

              <div className="w-full md:w-1/2 flex justify-center items-center relative">
                {/* placeholder for product mockup and splashes */}
                <div className="w-[260px] h-[360px] rounded-2xl bg-white/80 shadow-xl flex items-center justify-center relative">
                  <img src="/images/product-1.jpg" alt="product mockup" className="w-40 h-40 object-contain -translate-y-4" />

                  {/* bee svg flying animation */}
                  <div className="absolute -top-6 right-6 animate-bee">
                    <svg width="64" height="40" viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <ellipse cx="20" cy="20" rx="12" ry="10" fill="#F6C76B"/>
                      <ellipse cx="28" cy="18" rx="6" ry="4" fill="#5A4632"/>
                      <path d="M8 12c-4-2-6-6-4-8s6-1 10 1 8 4 10 7c2 3 1 7-3 8s-13 1-13 1" fill="#fff" opacity="0.2"/>
                    </svg>
                  </div>

                  {/* milk splash svg */}
                  <svg className="absolute -bottom-8 left-2 w-48 opacity-90 animate-splash" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 40 C30 10, 60 10, 90 40 C120 70, 150 70, 200 40 L200 60 L0 60 Z" fill="#fff" />
                  </svg>

                  {/* honey drip */}
                  <svg className="absolute -bottom-10 right-2 w-36 opacity-95 animate-honey" viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M40 0 C55 0, 72 18, 72 36 C72 62, 56 90, 40 110 C24 90, 8 62, 8 36 C8 18, 25 0, 40 0 Z" fill="#F0A54D" />
                    <ellipse cx="40" cy="30" rx="12" ry="6" fill="#FFD27A" opacity="0.6"/>
                  </svg>
                </div>

                {/* animated welcome text overlay */}
                <div className="absolute left-6 top-6">
                  <div className="px-4 py-2 rounded-lg bg-white/80 backdrop-blur-sm shadow-md animate-welcome">
                    <strong className="block text-xl">Welcome to Feezish</strong>
                    <span className="text-sm text-[#8a6b3a]">Where nature meets skincare</span>
                  </div>
                </div>
              </div>
            </div>

            {/* curved honey drip divider */}
            <div className="h-12 bg-gradient-to-b from-transparent to-[#FFF8E7] -mt-2" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-serif">The Purity of Feezish</h2>
            <p className="mt-4">Feezish blends real milk extracts and pure honey with gentle botanicals to provide the nourishment your skin craves. Each product is crafted to soothe, hydrate, and restore natural radiance.</p>
            <ul className="mt-4 space-y-2">
              <li>• Natural ingredients, ethically sourced</li>
              <li>• Gentle on all skin types</li>
              <li>• No harsh chemicals or parabens</li>
            </ul>
          </div>
          <div className="flex justify-center">
            <img src="/images/about-mockup.jpg" alt="milk and honey jar" className="w-80 h-56 object-cover rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-white/40">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-semibold">Our Bestsellers</h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <article key={i} className="bg-white rounded-xl p-4 shadow hover:shadow-lg transform hover:-translate-y-1 transition">
                <div className="h-44 flex items-center justify-center">
                  <img src={`/images/product-${(i%3)+1}.jpg`} alt={`product-${i}`} className="object-contain h-36" />
                </div>
                <h4 className="mt-3 font-medium">Feezish Product {i + 1}</h4>
                <p className="text-sm mt-2">Soothing milk & honey formula for radiant skin.</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold">$29</span>
                  <button className="px-3 py-2 rounded-md bg-gradient-to-r from-[#F6C76B] to-[#F0A54D] text-white text-sm">Add to Cart</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-semibold">Loved by Skin, Trusted by You</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Aisha', 'Maya', 'Zoe'].map((name, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#F6C76B]/60 flex items-center justify-center">{name[0]}</div>
                  <div>
                    <div className="font-medium">{name}</div>
                    <div className="text-sm text-gray-500">Verified buyer</div>
                  </div>
                </div>
                <p className="mt-4 text-sm">"My skin has never felt softer — the milk and honey products are a dream."</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="py-16 bg-gradient-to-b from-[#FFF3E2] to-[#FFF8E7]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold">Join the Feezish Glow Club</h3>
          <p className="mt-3">Get exclusive skincare tips and 10% off your first order.</p>
          <div className="mt-6 flex justify-center">
            <input className="w-2/3 md:w-1/2 px-4 py-3 rounded-l-full border border-[#F0A54D]/40 focus:outline-none" placeholder="Enter your email" />
            <button className="px-6 py-3 rounded-r-full bg-gradient-to-r from-[#F6C76B] to-[#F0A54D] text-white">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-8 bg-[#FFF3E2]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6 items-start">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F6C76B] to-[#F0A54D] flex items-center justify-center">🌼</div>
              <div>
                <div className="font-semibold">Feezish</div>
                <div className="text-sm text-gray-600">Crafted with Milk & Honey</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 w-full md:w-auto">
            <div>
              <h5 className="font-medium">Shop</h5>
              <ul className="mt-2 text-sm space-y-2 text-gray-700">
                <li><a href="#products">Products</a></li>
                <li><a href="#">Bestsellers</a></li>
                <li><a href="#">Gift Sets</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium">Company</h5>
              <ul className="mt-2 text-sm space-y-2 text-gray-700">
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 mt-8 text-center text-sm text-gray-600">© 2025 Feezish — Crafted with Milk & Honey.</div>
      </footer>

      {/* Inline styles for simple animations (can be moved to global CSS or Tailwind config) */}
      <style>{`
        @keyframes bee-fly {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(-8px,-10px) rotate(-8deg); }
          50% { transform: translate(12px,-16px) rotate(10deg); }
          75% { transform: translate(8px,-6px) rotate(-6deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
        .animate-bee { animation: bee-fly 3.5s infinite ease-in-out; }

        @keyframes splash {
          0% { transform: translateY(6px) scale(0.98); opacity: .96 }
          50% { transform: translateY(0px) scale(1); opacity: 1 }
          100% { transform: translateY(6px) scale(0.98); opacity: .96 }
        }
        .animate-splash { animation: splash 2.6s infinite ease-in-out; }

        @keyframes honey-drip {
          0% { transform: translateY(0) scaleY(1); }
          50% { transform: translateY(4px) scaleY(0.98); }
          100% { transform: translateY(0) scaleY(1); }
        }
        .animate-honey { animation: honey-drip 3s infinite ease-in-out; }

        @keyframes welcome-pulse {
          0% { transform: translateY(0) scale(1); opacity: 1 }
          50% { transform: translateY(-4px) scale(1.02); opacity: .98 }
          100% { transform: translateY(0) scale(1); opacity: 1 }
        }
        .animate-welcome { animation: welcome-pulse 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
}
