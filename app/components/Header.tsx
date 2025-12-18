"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

interface HeaderProps {
  activePage?: "home" | "collections" | "shop" | "about" | "contact";
}

export default function Header({ activePage }: HeaderProps) {
  const { cartCount } = useCart();

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white rounded-full shadow-lg px-6 py-3 flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-bold text-gray-900 text-xl tracking-tight">VOGUE</span>
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <Link 
            href="/" 
            className={activePage === "home" ? "text-gray-900 font-medium" : "text-gray-700 hover:text-gray-900"}
          >
            Home
          </Link>
          <Link 
            href="/collections" 
            className={activePage === "collections" ? "text-gray-900 font-medium" : "text-gray-700 hover:text-gray-900"}
          >
            Collections
          </Link>
          <Link 
            href="/shop" 
            className={activePage === "shop" ? "text-gray-900 font-medium" : "text-gray-700 hover:text-gray-900"}
          >
            Shop
          </Link>
          <Link 
            href="/about" 
            className={activePage === "about" ? "text-gray-900 font-medium" : "text-gray-700 hover:text-gray-900"}
          >
            About
          </Link>
          <Link 
            href="/contact" 
            className={activePage === "contact" ? "text-gray-900 font-medium" : "text-gray-700 hover:text-gray-900"}
          >
            Contact
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-gray-700 hover:text-gray-900 font-medium text-sm transition">
            Login
          </Link>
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
  );
}
