'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '@/lib/api';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  phone: string;
  wishlist: string[];
  addresses: Array<{
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
  }>;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  toggleWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('shopnest_token');
    const savedUser = localStorage.getItem('shopnest_user');
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('shopnest_token');
        localStorage.removeItem('shopnest_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authAPI.login({ email, password });
    const { token, user: userData } = res.data;
    localStorage.setItem('shopnest_token', token);
    localStorage.setItem('shopnest_user', JSON.stringify(userData));
    setUser(userData);
  };

  const register = async (name: string, email: string, password: string) => {
    const res = await authAPI.register({ name, email, password });
    const { token, user: userData } = res.data;
    localStorage.setItem('shopnest_token', token);
    localStorage.setItem('shopnest_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('shopnest_token');
    localStorage.removeItem('shopnest_user');
    setUser(null);
    authAPI.logout().catch(() => {});
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem('shopnest_user', JSON.stringify(updated));
    }
  };

  const toggleWishlist = async (productId: string) => {
    if (!user) return;
    try {
      const res = await authAPI.toggleWishlist(productId);
      const wishlistIds = res.data.wishlist.map((item: { _id: string }) => item._id);
      updateUser({ wishlist: wishlistIds });
    } catch (error) {
      console.error('Wishlist error:', error);
    }
  };

  const isInWishlist = useCallback(
    (productId: string) => {
      return user?.wishlist?.includes(productId) || false;
    },
    [user?.wishlist]
  );

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser, toggleWishlist, isInWishlist }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
