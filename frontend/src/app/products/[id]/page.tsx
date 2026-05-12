'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { productAPI } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import ProductCard from '@/components/ProductCard';

interface Product {
  _id: string; name: string; price: number; originalPrice?: number; discount?: number;
  description: string; category: string; brand: string; stock: number; ratings: number; numReviews: number;
  images: Array<{ url: string; alt: string }>; reviews: Array<{ _id: string; user: { name: string }; name: string; rating: number; comment: string; createdAt: string }>;
  isFlashSale?: boolean; flashSalePrice?: number; isFeatured?: boolean; tags?: string[];
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, isInCart } = useCart();
  const { user, toggleWishlist, isInWishlist } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await productAPI.getProduct(id as string);
        setProduct(res.data.product);
        try { const relRes = await productAPI.getRelated(res.data.product._id); setRelated(relRes.data.products || []); } catch {}
      } catch { console.error('Product not found'); }
      finally { setLoading(false); }
    };
    if (id) fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="text-6xl mb-4">😔</div>
      <h2 className="text-2xl font-bold text-white mb-2">Product Not Found</h2>
      <Link href="/products" className="btn-gradient mt-4">Browse Products</Link>
    </div>
  );

  const displayPrice = product.isFlashSale && product.flashSalePrice ? product.flashSalePrice : product.price;
  const inCart = isInCart(product._id);
  const inWishlist = user ? isInWishlist(product._id) : false;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({ _id: product._id, name: product.name, price: displayPrice, originalPrice: product.originalPrice, image: product.images?.[0]?.url || '', quantity: 1, stock: product.stock });
    }
  };

  const renderStars = (rating: number) => Array.from({ length: 5 }, (_, i) => (
    <svg key={i} className={`w-5 h-5 ${i < Math.floor(rating) ? 'star-filled' : 'star-empty'}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ));

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-white transition-colors">Products</Link>
          <span>/</span>
          <span className="text-gray-400">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Images */}
          <div className="animate-fade-in-up">
            <div className="glass-card overflow-hidden mb-4">
              <div className="aspect-square relative">
                <img src={product.images?.[selectedImage]?.url || 'https://via.placeholder.com/600'} alt={product.name} className="w-full h-full object-cover" />
                {product.discount && product.discount > 0 && <span className="absolute top-4 left-4 badge badge-sale text-sm">-{product.discount}%</span>}
                {product.isFlashSale && <span className="absolute top-4 right-4 badge text-sm" style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: 'white' }}>⚡ Flash Sale</span>}
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-violet-500 shadow-lg shadow-violet-500/20' : 'border-white/10 hover:border-white/30'}`}>
                    <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="animate-slide-right">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-violet-400 font-medium">{product.category}</span>
              <span className="text-gray-600">•</span>
              <span className="text-sm text-gray-500">{product.brand}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex">{renderStars(product.ratings)}</div>
              <span className="text-sm text-gray-400">{product.ratings} ({product.numReviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-white">₹{displayPrice.toLocaleString()}</span>
              {product.originalPrice && product.originalPrice > displayPrice && (
                <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
              )}
              {product.discount && product.discount > 0 && <span className="text-sm font-semibold text-emerald-400">Save {product.discount}%</span>}
            </div>

            <p className="text-gray-400 leading-relaxed mb-8">{product.description}</p>

            <div className="flex items-center gap-2 mb-6">
              {product.stock > 0 ? <span className="badge badge-stock">✓ In Stock ({product.stock})</span> : <span className="badge bg-red-500/15 text-red-400 border border-red-500/30">✗ Out of Stock</span>}
            </div>

            {/* Quantity + Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center glass-card !rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-gray-400 hover:text-white transition-colors">−</button>
                <span className="px-4 py-3 text-white font-medium min-w-[48px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-4 py-3 text-gray-400 hover:text-white transition-colors">+</button>
              </div>
              <button onClick={handleAddToCart} disabled={inCart || product.stock === 0} className={`flex-1 py-3.5 px-8 rounded-xl font-semibold text-base transition-all ${inCart ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : product.stock === 0 ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'btn-gradient'}`}>
                {product.stock === 0 ? 'Out of Stock' : inCart ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              {user && (
                <button onClick={() => toggleWishlist(product._id)} className={`p-3.5 rounded-xl border transition-all ${inWishlist ? 'bg-pink-500/10 border-pink-500/30 text-pink-500' : 'border-white/10 text-gray-400 hover:text-pink-400 hover:border-pink-500/30'}`}>
                  <svg className="w-6 h-6" fill={inWishlist ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                </button>
              )}
            </div>

            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (<span key={tag} className="px-3 py-1 rounded-lg bg-white/5 text-xs text-gray-400 border border-white/5">#{tag}</span>))}
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-white mb-8">Customer Reviews ({product.numReviews})</h2>
            <div className="space-y-4">
              {product.reviews.map((review) => (
                <div key={review._id} className="glass-card p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">{review.name.charAt(0)}</div>
                      <div><p className="text-sm font-medium text-white">{review.name}</p><div className="flex">{renderStars(review.rating)}</div></div>
                    </div>
                    <span className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (<ProductCard key={p._id} product={p} />))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
