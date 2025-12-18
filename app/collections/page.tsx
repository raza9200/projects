"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { useCart } from "../context/CartContext";

export default function Collections() {
  const { cartCount, addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState("All");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const products = [
    {
      id: 1,
      name: "Cashmere Sweater",
      price: "$189",
      category: "Winter Essentials",
      color: "Charcoal Gray",
      image: "/bg.jpeg"
    },
    {
      id: 2,
      name: "Silk Blouse",
      price: "$129",
      category: "Spring Romance",
      color: "Ivory",
      image: "/bg.jpeg"
    },
    {
      id: 3,
      name: "Wool Blazer",
      price: "$349",
      category: "Business Elegance",
      color: "Navy Blue",
      image: "/bg.jpeg"
    },
    {
      id: 4,
      name: "Linen Pants",
      price: "$159",
      category: "Casual Comfort",
      color: "Beige",
      image: "/bg.jpeg"
    },
    {
      id: 5,
      name: "Evening Gown",
      price: "$499",
      category: "Evening Glamour",
      color: "Burgundy",
      image: "/bg.jpeg"
    },
    {
      id: 6,
      name: "Cotton Dress",
      price: "$119",
      category: "Summer Breeze",
      color: "Sky Blue",
      image: "/bg.jpeg"
    },
    {
      id: 7,
      name: "Leather Jacket",
      price: "$429",
      category: "Winter Essentials",
      color: "Black",
      image: "/bg.jpeg"
    },
    {
      id: 8,
      name: "Trench Coat",
      price: "$389",
      category: "Spring Romance",
      color: "Camel",
      image: "/bg.jpeg"
    },
    {
      id: 9,
      name: "Pencil Skirt",
      price: "$139",
      category: "Business Elegance",
      color: "Charcoal",
      image: "/bg.jpeg"
    },
    {
      id: 10,
      name: "Denim Jeans",
      price: "$98",
      category: "Casual Comfort",
      color: "Dark Wash",
      image: "/bg.jpeg"
    },
    {
      id: 11,
      name: "Sequin Top",
      price: "$219",
      category: "Evening Glamour",
      color: "Gold",
      image: "/bg.jpeg"
    },
    {
      id: 12,
      name: "Maxi Dress",
      price: "$169",
      category: "Summer Breeze",
      color: "Floral Print",
      image: "/bg.jpeg"
    }
  ];

  const categories = ["All", "Winter Essentials", "Spring Romance", "Business Elegance", "Casual Comfort", "Evening Glamour", "Summer Breeze"];

  const filteredProducts = activeFilter === "All" 
    ? products 
    : products.filter(product => product.category === activeFilter);

  return (
    <div className="relative min-h-screen">
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white rounded-full shadow-lg px-6 py-3 flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-xl tracking-tight">VOGUE</span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
            <Link href="/collections" className="text-gray-900 font-medium">Collections</Link>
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

      <div className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
        <img src="/bg.jpeg" alt="VOGUE Collections" className="w-full h-full object-cover" />
        <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <h1 className="text-7xl font-bold mb-6 tracking-tight">Explore Collections</h1>
            <p className="text-2xl font-light leading-relaxed">
              Discover our curated collections designed to elevate your style
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="relative min-h-screen px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto pt-16 pb-20">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Collections
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our curated catalog of timeless pieces designed for every occasion.
            </p>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full text-sm transition ${
                  activeFilter === category
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
                {/* Product Image */}
                <div className="relative aspect-[3/4] bg-gray-200 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-gray-100">
                    <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
                
                {/* Product Info */}
                <div className="p-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{product.category}</p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{product.color}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">{product.price}</span>
                    <button 
                      onClick={() => {
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: parseInt(product.price.replace('$', '')),
                          size: "M",
                          color: product.color,
                          image: product.image
                        });
                        setToastMessage(`${product.name} added to cart!`);
                        setShowToast(true);
                      }}
                      className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} />
      <Footer />
    </div>
  );
}
