"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { useCart } from "../context/CartContext";

export default function Shop() {
  const { cartCount, addToCart } = useCart();
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState("all");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const products = [
    {
      id: 1,
      name: "Classic White Shirt",
      price: 89,
      originalPrice: 120,
      category: "Tops",
      image: "/bg.jpeg",
      rating: 4.5,
      reviews: 128,
      inStock: true,
      sale: true
    },
    {
      id: 2,
      name: "Slim Fit Chinos",
      price: 129,
      category: "Bottoms",
      image: "/bg.jpeg",
      rating: 4.8,
      reviews: 95,
      inStock: true,
      sale: false
    },
    {
      id: 3,
      name: "Wool Overcoat",
      price: 449,
      originalPrice: 599,
      category: "Outerwear",
      image: "/bg.jpeg",
      rating: 4.9,
      reviews: 203,
      inStock: true,
      sale: true
    },
    {
      id: 4,
      name: "Silk Scarf",
      price: 79,
      category: "Accessories",
      image: "/bg.jpeg",
      rating: 4.6,
      reviews: 64,
      inStock: true,
      sale: false
    },
    {
      id: 5,
      name: "Leather Ankle Boots",
      price: 289,
      originalPrice: 350,
      category: "Footwear",
      image: "/bg.jpeg",
      rating: 4.7,
      reviews: 156,
      inStock: false,
      sale: true
    },
    {
      id: 6,
      name: "Cashmere Sweater",
      price: 219,
      category: "Tops",
      image: "/bg.jpeg",
      rating: 4.9,
      reviews: 187,
      inStock: true,
      sale: false
    },
    {
      id: 7,
      name: "Tailored Blazer",
      price: 389,
      category: "Outerwear",
      image: "/bg.jpeg",
      rating: 4.8,
      reviews: 142,
      inStock: true,
      sale: false
    },
    {
      id: 8,
      name: "Cotton T-Shirt",
      price: 45,
      originalPrice: 65,
      category: "Tops",
      image: "/bg.jpeg",
      rating: 4.3,
      reviews: 289,
      inStock: true,
      sale: true
    }
  ];

  const filteredProducts = products
    .filter((product) => {
      if (priceRange === "all") return true;
      if (priceRange === "under100") return product.price < 100;
      if (priceRange === "100to200") return product.price >= 100 && product.price < 200;
      if (priceRange === "200to400") return product.price >= 200 && product.price < 400;
      if (priceRange === "over400") return product.price >= 400;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="relative min-h-screen bg-gray-50">
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white rounded-full shadow-lg px-6 py-3 flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-xl tracking-tight">VOGUE</span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
            <Link href="/collections" className="text-gray-700 hover:text-gray-900">Collections</Link>
            <Link href="/shop" className="text-gray-900 font-medium">Shop</Link>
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

      <div className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
        <img src="/bg.jpeg" alt="Shop VOGUE" className="w-full h-full object-cover" />
        <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <h1 className="text-7xl font-bold mb-6 tracking-tight">Shop Collection</h1>
            <p className="text-2xl font-light leading-relaxed">
              Discover timeless pieces crafted with excellence
            </p>
          </div>
        </div>
      </div>

      <main className="px-4 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center justify-between mb-8 bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <label className="text-sm font-semibold text-gray-700">Price Range:</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 outline-none"
              >
                <option value="all">All Prices</option>
                <option value="under100">Under $100</option>
                <option value="100to200">$100 - $200</option>
                <option value="200to400">$200 - $400</option>
                <option value="over400">Over $400</option>
              </select>
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-semibold text-gray-700">Sort By:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.sale && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      SALE
                    </span>
                  )}
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold text-sm">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">{product.category}</p>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{product.name}</h3>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">({product.reviews})</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>

                  <button
                    disabled={!product.inStock}
                    onClick={() => {
                      if (product.inStock) {
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          size: "M",
                          color: product.category,
                          image: product.image
                        });
                        setToastMessage(`${product.name} added to cart!`);
                        setShowToast(true);
                      }
                    }}
                    className={`w-full py-3 rounded-lg font-semibold transition ${
                      product.inStock
                        ? "bg-gray-900 text-white hover:bg-gray-800"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">No products found in this price range.</p>
            </div>
          )}
        </div>
      </main>

      <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} />
      <Footer />
    </div>
  );
}
