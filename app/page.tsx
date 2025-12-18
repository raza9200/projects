"use client";

import Link from "next/link";
import Footer from "./components/Footer";
import { useCart } from "./context/CartContext";

export default function Home() {
  const { cartCount } = useCart();
  const scrollToCollections = () => {
    document.getElementById('collections-section')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <div className="relative">
      {/* Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white rounded-full shadow-lg px-6 py-3 flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-xl tracking-tight">VOGUE</span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/" className="text-gray-900 font-medium">Home</Link>
            <Link href="/collections" className="text-gray-700 hover:text-gray-900">Collections</Link>
            <Link href="/shop" className="text-gray-700 hover:text-gray-900">Shop</Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900">About</Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-700 hover:text-gray-900 font-medium text-sm transition">
              Login
            </button>
            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition">
              <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative min-h-screen flex flex-col items-center justify-center px-4">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <img 
            src="/bg.jpeg" 
            alt="Background" 
            className="w-full h-full object-cover blur-sm"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Badge */}
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 mb-8 shadow-sm">
          <span className="text-sm text-gray-800">New Winter Collection 2025</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-7xl font-bold text-white text-center mb-6 max-w-4xl leading-tight">
          Style with confidence.
        </h1>

        {/* Subheading */}
        <p className="text-xl text-white text-center mb-4 max-w-2xl">
          Elevate your wardrobe with timeless pieces.
        </p>
        <p className="text-xl text-white text-center mb-12 max-w-2xl">
          Fashion that speaks for itself.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4">
          <button className="bg-white hover:bg-gray-50 text-gray-900 px-6 py-3 rounded-full font-medium shadow-sm transition flex items-center gap-2">
            Shop Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="text-white px-6 py-3 rounded-full font-medium hover:bg-white/20 transition">
            View Lookbook
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <button 
            onClick={scrollToCollections}
            className="flex flex-col items-center gap-2 bg-white/30 backdrop-blur-sm px-3 py-2 rounded-full cursor-pointer hover:bg-white/50 transition"
          >
            <span className="text-xs text-white uppercase tracking-wider">SCROLL ↓</span>
          </button>
        </div>
      </main>

      {/* Collections Section */}
      <section id="collections-section" className="relative min-h-screen bg-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Featured Collections</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our curated selection of timeless pieces
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Collection Card 1 */}
            <Link href="/collections" className="group">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="/bg.jpeg" 
                  alt="Winter Essentials" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">Winter Essentials</h3>
                  <p className="text-sm mb-4">Cozy and elegant pieces for the season</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    Explore Collection
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Collection Card 2 */}
            <Link href="/collections" className="group">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="/bg.jpeg" 
                  alt="Business Elegance" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">Business Elegance</h3>
                  <p className="text-sm mb-4">Professional and sophisticated styles</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    Explore Collection
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Collection Card 3 */}
            <Link href="/collections" className="group">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="/bg.jpeg" 
                  alt="Evening Glamour" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">Evening Glamour</h3>
                  <p className="text-sm mb-4">Stunning pieces for special occasions</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    Explore Collection
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/collections" 
              className="inline-block bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full text-lg font-semibold transition shadow-lg"
            >
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
