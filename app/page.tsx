import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen">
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
          <button className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Cart
          </button>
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
          <div className="flex flex-col items-center gap-2 bg-white/30 backdrop-blur-sm px-3 py-2 rounded-full cursor-pointer hover:bg-white/50 transition">
            <span className="text-xs text-white uppercase tracking-wider">SCROLL ↓</span>
          </div>
        </div>
      </main>
    </div>
  );
}
