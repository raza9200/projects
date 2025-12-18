"use client";

import Link from "next/link";
import Image from "next/image";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

export default function About() {
  const { cartCount } = useCart();

  return (
    <div className="relative min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white rounded-full shadow-lg px-6 py-3 flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-xl tracking-tight">VOGUE</span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
            <Link href="/collections" className="text-gray-700 hover:text-gray-900">Collections</Link>
            <Link href="/shop" className="text-gray-700 hover:text-gray-900">Shop</Link>
            <Link href="/about" className="text-gray-900 font-medium">About</Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900">Contact</Link>
          </div>
          <Link href="/cart" className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Cart {cartCount > 0 && `(${cartCount})`}
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="relative min-h-screen bg-white">
        {/* Hero Section */}
        <div className="relative h-[70vh] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
          <img 
            src="/bg.jpeg" 
            alt="VOGUE Story"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
            <div className="text-center text-white max-w-4xl">
              <h1 className="text-7xl font-bold mb-6 tracking-tight">
                Redefining Elegance
              </h1>
              <p className="text-2xl font-light leading-relaxed">
                Since 1987, we've been crafting timeless fashion that celebrates individuality and sophistication.
              </p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="max-w-7xl mx-auto px-4 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Legacy</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in the heart of Milan, VOGUE emerged from a passion for exceptional craftsmanship and 
                  timeless design. What began as a small atelier has evolved into a global symbol of refined elegance.
                </p>
                <p>
                  Every piece in our collection tells a story—of artisans who pour their expertise into every stitch, 
                  of materials sourced from the finest mills across Europe, and of a commitment to sustainability 
                  that honors both people and planet.
                </p>
                <p>
                  We believe true style transcends trends. It's about confidence, authenticity, and the quiet power 
                  of wearing something crafted with intention.
                </p>
              </div>
            </div>
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/bg.jpeg" 
                alt="VOGUE Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-b from-gray-50 to-white py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These principles guide everything we do, from design to delivery.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Value 1 */}
              <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Craftsmanship</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every garment is a masterpiece, meticulously crafted by skilled artisans using techniques 
                  perfected over generations.
                </p>
              </div>

              {/* Value 2 */}
              <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Sustainability</h3>
                <p className="text-gray-600 leading-relaxed">
                  We're committed to responsible fashion—using organic materials, ethical production, 
                  and carbon-neutral shipping.
                </p>
              </div>

              {/* Value 3 */}
              <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovation</h3>
                <p className="text-gray-600 leading-relaxed">
                  While honoring tradition, we embrace innovation—from smart fabrics to digital design 
                  experiences that elevate fashion.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div className="group">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">35+</div>
                <div className="text-gray-300 text-lg">Years of Excellence</div>
              </div>
              <div className="group">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">500K+</div>
                <div className="text-gray-300 text-lg">Happy Customers</div>
              </div>
              <div className="group">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">120+</div>
                <div className="text-gray-300 text-lg">Countries Worldwide</div>
              </div>
              <div className="group">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">98%</div>
                <div className="text-gray-300 text-lg">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="max-w-7xl mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">The Artisans</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the talented individuals who bring VOGUE's vision to life.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Team Member 1 */}
            <div className="group">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <img 
                  src="/bg.jpeg" 
                  alt="Team Member"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Isabella Romano</h3>
              <p className="text-gray-600 mb-2">Creative Director</p>
              <p className="text-sm text-gray-500">20+ years of haute couture</p>
            </div>

            {/* Team Member 2 */}
            <div className="group">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <img 
                  src="/bg.jpeg" 
                  alt="Team Member"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Marcus Chen</h3>
              <p className="text-gray-600 mb-2">Head of Design</p>
              <p className="text-sm text-gray-500">Former Dior designer</p>
            </div>

            {/* Team Member 3 */}
            <div className="group">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <img 
                  src="/bg.jpeg" 
                  alt="Team Member"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Sophie Laurent</h3>
              <p className="text-gray-600 mb-2">Master Tailor</p>
              <p className="text-sm text-gray-500">Parisian atelier trained</p>
            </div>

            {/* Team Member 4 */}
            <div className="group">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <img 
                  src="/bg.jpeg" 
                  alt="Team Member"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">James Morrison</h3>
              <p className="text-gray-600 mb-2">Sustainability Lead</p>
              <p className="text-sm text-gray-500">Environmental advocate</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {/* <div className="bg-gradient-to-r from-orange-500 to-pink-600 py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-5xl font-bold text-white mb-6">Join Our Story</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Experience fashion that's crafted with passion, designed with purpose, and made to last a lifetime.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link 
                href="/shop"
                className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
              >
                Explore Collection
              </Link>
              <Link 
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div> */}
      </main>

      <Footer />
    </div>
  );
}
