'use client';

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { productAPI } from '@/lib/api';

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

const CATEGORIES = ['All','Electronics','Fashion','Home & Living','Beauty','Sports','Books','Toys','Health'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page: currentPage, limit: 12, sort };
      if (category !== 'All') params.category = category;
      if (search) params.search = search;
      if (searchParams.get('featured')) params.featured = 'true';
      if (searchParams.get('flashSale')) params.flashSale = 'true';
      const res = await productAPI.getProducts(params);
      setProducts(res.data.products || []);
      setTotalPages(res.data.totalPages || 1);
      setTotal(res.data.total || 0);
    } catch { setProducts([]); }
    finally { setLoading(false); }
  }, [currentPage, category, sort, search, searchParams]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);
  useEffect(() => {
    setCategory(searchParams.get('category') || 'All');
    setSearch(searchParams.get('search') || '');
    setSearchInput(searchParams.get('search') || '');
    setCurrentPage(1);
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); setSearch(searchInput); setCurrentPage(1); };

  const getPageTitle = () => {
    if (searchParams.get('flashSale')) return '⚡ Flash Sale';
    if (searchParams.get('featured')) return '★ Featured Products';
    if (search) return `Search: "${search}"`;
    if (category !== 'All') return category;
    return 'All Products';
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{getPageTitle()}</h1>
          <p className="text-gray-500">{total} products found</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="glass-card p-5 sticky top-24">
              <form onSubmit={handleSearch} className="mb-6">
                <label className="text-sm font-medium text-gray-400 mb-2 block">Search</label>
                <input type="text" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="Search..." className="glass-input text-sm" id="products-search" />
              </form>
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-400 mb-3">Category</h3>
                <div className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <button key={cat} onClick={() => { setCategory(cat); setCurrentPage(1); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${category === cat ? 'bg-violet-500/15 text-violet-400 font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-3">Sort By</h3>
                <div className="space-y-1">
                  {SORT_OPTIONS.map((o) => (
                    <button key={o.value} onClick={() => { setSort(o.value); setCurrentPage(1); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${sort === o.value ? 'bg-violet-500/15 text-violet-400 font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile sort */}
          <div className="lg:hidden">
            <select value={sort} onChange={(e) => { setSort(e.target.value); setCurrentPage(1); }} className="glass-input text-sm !py-2.5 !w-auto">
              {SORT_OPTIONS.map((o) => (<option key={o.value} value={o.value} className="bg-gray-900">{o.label}</option>))}
            </select>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="glass-card overflow-hidden"><div className="aspect-square skeleton" /><div className="p-4 space-y-3"><div className="h-3 skeleton w-20" /><div className="h-4 skeleton w-full" /><div className="h-5 skeleton w-24" /></div></div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
                <button onClick={() => { setCategory('All'); setSearch(''); setSearchInput(''); }} className="btn-gradient">Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 stagger-children">
                  {products.map((product) => (<div key={product._id} className="animate-fade-in-up opacity-0"><ProductCard product={product} /></div>))}
                </div>
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="btn-ghost !py-2.5 !px-4 text-sm disabled:opacity-30">← Prev</button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button key={page} onClick={() => setCurrentPage(page)} className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${currentPage === page ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white' : 'text-gray-400 hover:bg-white/5'}`}>{page}</button>
                    ))}
                    <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="btn-ghost !py-2.5 !px-4 text-sm disabled:opacity-30">Next →</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (<Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>}><ProductsContent /></Suspense>);
}
