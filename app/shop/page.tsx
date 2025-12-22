"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Toast from "../components/Toast";
import { useCart } from "../context/CartContext";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  originalPrice: number | null;
  category: string;
  subcategory: string | null;
  image: string;
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  rating: number;
  reviewCount: number;
  sale: boolean;
  featured: boolean;
  sizes: string[];
  colors: string[];
  material: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export default function Shop() {
  const { cartCount, addToCart } = useCart();
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState("all");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Memoize filtered and sorted products to avoid recalculation on every render
  const filteredProducts = useMemo(() => {
    return products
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
        if (sortBy === "featured") return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        return 0;
      });
  }, [products, priceRange, sortBy]);

  return (
    <div className="relative min-h-screen bg-gray-50">
      <Header activePage="shop" />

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

          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
              <p className="mt-4 text-gray-600">Loading products...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg">
              {error}
            </div>
          ) : (
            <>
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
                        <span className="text-xs text-gray-500">({product.reviewCount})</span>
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
                              size: product.sizes[0] || "M",
                              color: product.colors[0] || product.category,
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
            </>
          )}
        </div>
      </main>

      <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} />
      <Footer />
    </div>
  );
}
