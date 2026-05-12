'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-20 px-4">
        <div className="text-7xl mb-6">🛒</div>
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Add some products to get started</p>
        <Link href="/products" className="btn-gradient">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">Shopping Cart</h1>
          <button onClick={clearCart} className="text-sm text-red-400 hover:text-red-300 transition-colors">Clear Cart</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item._id} className="glass-card p-4 sm:p-6 flex gap-4 sm:gap-6 animate-fade-in-up">
                <Link href={`/products/${item._id}`} className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item._id}`} className="text-base sm:text-lg font-semibold text-white hover:text-violet-400 transition-colors line-clamp-2">{item.name}</Link>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg font-bold text-white">₹{item.price.toLocaleString()}</span>
                    {item.originalPrice && item.originalPrice > item.price && <span className="text-sm text-gray-500 line-through">₹{item.originalPrice.toLocaleString()}</span>}
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center glass-card !rounded-lg overflow-hidden">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="px-3 py-1.5 text-gray-400 hover:text-white text-sm">−</button>
                      <span className="px-3 py-1.5 text-white text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-3 py-1.5 text-gray-400 hover:text-white text-sm">+</button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-gray-300">₹{(item.price * item.quantity).toLocaleString()}</span>
                      <button onClick={() => removeFromCart(item._id)} className="text-gray-500 hover:text-red-400 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-6">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Subtotal ({items.length} items)</span><span className="text-white">₹{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Tax (18% GST)</span><span className="text-white">₹{tax.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Shipping</span><span className={shipping === 0 ? 'text-emerald-400' : 'text-white'}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
                {shipping > 0 && <p className="text-xs text-gray-500">Free shipping on orders above ₹500</p>}
                <div className="border-t border-white/10 pt-3 mt-3">
                  <div className="flex justify-between"><span className="text-base font-bold text-white">Total</span><span className="text-xl font-bold gradient-text">₹{total.toLocaleString()}</span></div>
                </div>
              </div>
              <Link href="/checkout" className="btn-gradient w-full !py-3.5 text-base mt-6 flex items-center justify-center gap-2">
                Proceed to Checkout
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
              <Link href="/products" className="block text-center text-sm text-gray-500 hover:text-white mt-4 transition-colors">← Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
