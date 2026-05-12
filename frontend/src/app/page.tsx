'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { productAPI } from '@/lib/api';

const categories = [
  { name: 'Electronics', icon: '⚡', gradient: 'from-blue-500 to-cyan-500' },
  { name: 'Fashion', icon: '👗', gradient: 'from-pink-500 to-rose-500' },
  { name: 'Beauty', icon: '✨', gradient: 'from-purple-500 to-violet-500' },
  { name: 'Sports', icon: '🏃', gradient: 'from-emerald-500 to-green-500' },
  { name: 'Home & Living', icon: '🏠', gradient: 'from-amber-500 to-orange-500' },
  { name: 'Books', icon: '📚', gradient: 'from-indigo-500 to-blue-500' },
];

interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: Array<{ url: string; alt: string }>;
  ratings: number;
  numReviews: number;
  category: string;
  stock: number;
  isFlashSale?: boolean;
  flashSalePrice?: number;
  isFeatured?: boolean;
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [flashSaleProducts, setFlashSaleProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featuredRes, flashRes] = await Promise.all([
          productAPI.getProducts({ featured: 'true', limit: 8 }),
          productAPI.getProducts({ flashSale: 'true', limit: 4 }),
        ]);
        setFeaturedProducts(featuredRes.data.products || []);
        setFlashSaleProducts(flashRes.data.products || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full filter blur-[120px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/20 rounded-full filter blur-[120px] animate-float" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 rounded-full filter blur-[150px]" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                Premium Shopping Experience
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Discover
              <br />
              <span className="gradient-text">Premium</span>{' '}
              <span className="text-white">Products</span>
              <br />
              <span className="text-gray-400">You&apos;ll Love</span>
            </h1>

            <p className="text-lg text-gray-400 max-w-lg mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Explore curated collections of premium products with exclusive deals, 
              flash sales, and a seamless shopping experience.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Link href="/products" className="btn-gradient text-base !py-3.5 !px-8 flex items-center gap-2">
                Shop Now
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/products?flashSale=true" className="btn-ghost text-base !py-3.5 !px-8">
                Flash Deals ⚡
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-14 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {[
                { value: '10K+', label: 'Products' },
                { value: '50K+', label: 'Customers' },
                { value: '4.9', label: 'Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Shop by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Browse our extensive collection across various categories
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 stagger-children">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="glass-card p-6 text-center group animate-fade-in-up opacity-0"
              >
                <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {cat.icon}
                </div>
                <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {cat.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Section */}
      {flashSaleProducts.length > 0 && (
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 via-transparent to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">⚡</span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">Flash Sale</h2>
                  <span className="badge badge-sale animate-pulse">LIVE</span>
                </div>
                <p className="text-gray-500">Grab these deals before they&apos;re gone!</p>
              </div>
              <Link
                href="/products?flashSale=true"
                className="btn-ghost text-sm !py-2.5"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
              {flashSaleProducts.map((product) => (
                <div key={product._id} className="animate-fade-in-up opacity-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Featured <span className="gradient-text">Products</span>
              </h2>
              <p className="text-gray-500">Hand-picked premium products for you</p>
            </div>
            <Link href="/products?featured=true" className="btn-ghost text-sm !py-2.5">
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="glass-card overflow-hidden">
                  <div className="aspect-square skeleton" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 skeleton w-20" />
                    <div className="h-4 skeleton w-full" />
                    <div className="h-4 skeleton w-3/4" />
                    <div className="h-5 skeleton w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
              {featuredProducts.map((product) => (
                <div key={product._id} className="animate-fade-in-up opacity-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 opacity-90" />
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }} />
            <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Join the ShopNest Community
              </h2>
              <p className="text-white/80 max-w-md mx-auto mb-8">
                Get exclusive access to new arrivals, flash sales, and member-only discounts.
              </p>
              <Link href="/register" className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold py-3.5 px-8 rounded-xl hover:bg-gray-100 transition-all hover:shadow-xl">
                Create Account
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
