'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { authAPI } from '@/lib/api';
import ProductCard from '@/components/ProductCard';

interface WishlistProduct {
  _id: string; name: string; price: number; originalPrice?: number; discount?: number;
  images: Array<{ url: string; alt: string }>; ratings: number; numReviews: number;
  category: string; stock: number; isFlashSale?: boolean; flashSalePrice?: number; isFeatured?: boolean;
}

export default function WishlistPage() {
  const { user } = useAuth();
  const [wishlistProducts, setWishlistProducts] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user) { setLoading(false); return; }
      try {
        const res = await authAPI.getMe();
        setWishlistProducts(res.data.user.wishlist || []);
      } catch { console.error('Error fetching wishlist'); }
      finally { setLoading(false); }
    };
    fetchWishlist();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-20">
        <div className="text-7xl mb-6">💜</div>
        <h2 className="text-2xl font-bold text-white mb-2">Sign in to view your wishlist</h2>
        <p className="text-gray-500 mb-8">Save your favorite products for later</p>
        <Link href="/login" className="btn-gradient">Sign In</Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white mb-2">My Wishlist</h1>
        <p className="text-gray-500 mb-8">{wishlistProducts.length} saved items</p>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-6">💜</div>
            <h3 className="text-xl font-semibold text-white mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-8">Start adding products you love!</p>
            <Link href="/products" className="btn-gradient">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {wishlistProducts.map((product) => (
              <div key={product._id} className="animate-fade-in-up opacity-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
