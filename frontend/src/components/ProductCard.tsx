'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

interface ProductCardProps {
  product: {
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
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isInCart } = useCart();
  const { user, toggleWishlist, isInWishlist } = useAuth();

  const displayPrice = product.isFlashSale && product.flashSalePrice
    ? product.flashSalePrice
    : product.price;

  const inCart = isInCart(product._id);
  const inWishlist = user ? isInWishlist(product._id) : false;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      _id: product._id,
      name: product.name,
      price: displayPrice,
      originalPrice: product.originalPrice,
      image: product.images?.[0]?.url || '',
      quantity: 1,
      stock: product.stock,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (user) {
      toggleWishlist(product._id);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'star-filled' : 'star-empty'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <Link href={`/products/${product._id}`} className="group block">
      <div className="glass-card overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-dark-800">
          <img
            src={product.images?.[0]?.url || 'https://via.placeholder.com/400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            loading="lazy"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.discount && product.discount > 0 && (
              <span className="badge badge-sale">-{product.discount}%</span>
            )}
            {product.isFlashSale && (
              <span className="badge" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: 'white' }}>
                ⚡ Flash
              </span>
            )}
            {product.isFeatured && (
              <span className="badge badge-new">★ Featured</span>
            )}
          </div>

          {/* Wishlist Button */}
          {user && (
            <button
              onClick={handleWishlist}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg
                className={`w-4.5 h-4.5 transition-colors ${inWishlist ? 'text-pink-500 fill-pink-500' : ''}`}
                fill={inWishlist ? 'currentColor' : 'none'}
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          )}

          {/* Quick Add */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={handleAddToCart}
              disabled={inCart || product.stock === 0}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                product.stock === 0
                  ? 'bg-gray-600/80 text-gray-400 cursor-not-allowed'
                  : inCart
                  ? 'bg-emerald-500/80 text-white backdrop-blur-sm'
                  : 'bg-white/90 text-gray-900 hover:bg-white backdrop-blur-sm'
              }`}
            >
              {product.stock === 0 ? 'Out of Stock' : inCart ? '✓ In Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-violet-400 font-medium mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-gray-200 line-clamp-2 mb-2 group-hover:text-white transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">{renderStars(product.ratings)}</div>
            <span className="text-xs text-gray-500">({product.numReviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">
              ₹{displayPrice.toLocaleString()}
            </span>
            {product.originalPrice && product.originalPrice > displayPrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
