'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { authAPI, orderAPI } from '@/lib/api';

interface Order {
  _id: string; totalPrice: number; status: string; isPaid: boolean; createdAt: string;
  items: Array<{ name: string; quantity: number; price: number; image: string }>;
}

export default function DashboardPage() {
  const { user, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) { setName(user.name); setPhone(user.phone || ''); }
  }, [user]);

  useEffect(() => {
    if (activeTab === 'orders') {
      setLoadingOrders(true);
      orderAPI.getMyOrders().then((res) => setOrders(res.data.orders || [])).catch(() => {}).finally(() => setLoadingOrders(false));
    }
  }, [activeTab]);

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-white mb-4">Please sign in</h2>
        <Link href="/login" className="btn-gradient">Sign In</Link>
      </div>
    );
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setMessage('');
    try {
      await authAPI.updateProfile({ name, phone });
      updateUser({ name, phone });
      setMessage('Profile updated successfully!');
    } catch { setMessage('Failed to update profile.'); }
    finally { setSaving(false); }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const statusColors: Record<string, string> = {
    Processing: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Shipped: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    Delivered: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Cancelled: 'text-red-400 bg-red-500/10 border-red-500/20',
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-violet-500/25">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-gray-500">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-8">
          {/* Sidebar */}
          <nav className="sm:w-56 flex-shrink-0">
            <div className="glass-card p-2 flex sm:flex-col gap-1">
              {tabs.map((tab) => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all w-full text-left ${activeTab === tab.id ? 'bg-violet-500/15 text-violet-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                  <span>{tab.icon}</span> {tab.label}
                </button>
              ))}
              <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/5 transition-all w-full text-left mt-2">
                🚪 Sign Out
              </button>
            </div>
          </nav>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && (
              <div className="glass-card p-6 sm:p-8 animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6">Edit Profile</h2>
                {message && <div className={`mb-4 p-3 rounded-xl text-sm ${message.includes('success') ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>{message}</div>}
                <form onSubmit={handleUpdateProfile} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="glass-input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                    <input type="email" value={user.email} disabled className="glass-input opacity-50 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" className="glass-input" />
                  </div>
                  <button type="submit" disabled={saving} className="btn-gradient !py-3 flex items-center gap-2">
                    {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Save Changes'}
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6">My Orders</h2>
                {loadingOrders ? (
                  <div className="space-y-4">{Array.from({length: 3}).map((_, i) => <div key={i} className="glass-card p-6"><div className="h-4 skeleton w-40 mb-3" /><div className="h-3 skeleton w-60" /></div>)}</div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="text-5xl mb-4">📦</div>
                    <h3 className="text-lg font-semibold text-white mb-2">No orders yet</h3>
                    <Link href="/products" className="btn-gradient mt-4 inline-block">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order._id} className="glass-card p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div>
                            <p className="text-xs text-gray-500">Order #{order._id.slice(-8).toUpperCase()}</p>
                            <p className="text-xs text-gray-600">{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`badge border ${statusColors[order.status] || ''}`}>{order.status}</span>
                            <span className="text-sm font-bold text-white">₹{order.totalPrice.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {order.items.map((item, i) => (
                            <div key={i} className="text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-lg">{item.name} × {item.quantity}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="glass-card p-6 sm:p-8 animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6">Settings</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div><p className="text-sm font-medium text-white">Email Notifications</p><p className="text-xs text-gray-500">Receive order updates and promotions</p></div>
                    <div className="w-12 h-7 bg-violet-500 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full transition-all" /></div>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div><p className="text-sm font-medium text-white">Dark Mode</p><p className="text-xs text-gray-500">Always on for the premium experience</p></div>
                    <div className="w-12 h-7 bg-violet-500 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full" /></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
