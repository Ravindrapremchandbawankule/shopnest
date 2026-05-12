'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { orderAPI } from '@/lib/api';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ street: '', city: '', state: '', zipCode: '', country: 'India' });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');

  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-white mb-4">Please sign in to checkout</h2>
        <Link href="/login" className="btn-gradient">Sign In</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="text-7xl mb-6">🛒</div>
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <Link href="/products" className="btn-gradient mt-4">Browse Products</Link>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!address.street || !address.city || !address.state || !address.zipCode) {
      alert('Please fill in all address fields.'); setStep(1); return;
    }
    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        product: item._id, name: item.name, image: item.image, price: item.price, quantity: item.quantity,
      }));

      const orderRes = await orderAPI.createOrder({ items: orderItems, shippingAddress: address, paymentMethod });

      if (paymentMethod === 'razorpay') {
        try {
          const razorRes = await orderAPI.createRazorpayOrder(total);
          const { order: razorOrder, key } = razorRes.data;

          const options = {
            key, amount: razorOrder.amount, currency: razorOrder.currency, name: 'ShopNest',
            description: 'Order Payment', order_id: razorOrder.id,
            handler: async function (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) {
              try {
                await orderAPI.verifyPayment({ ...response, orderId: orderRes.data.order._id });
                clearCart(); router.push('/dashboard');
              } catch { alert('Payment verification failed.'); }
            },
            prefill: { name: user.name, email: user.email },
            theme: { color: '#8b5cf6' },
          };

          if (typeof window !== 'undefined' && (window as unknown as Record<string, unknown>).Razorpay) {
            const rzp = new ((window as unknown as Record<string, unknown>).Razorpay as new (options: object) => { open: () => void })(options);
            rzp.open();
          } else {
            alert('Razorpay SDK not loaded. Please add Razorpay script to your page. Order created successfully with COD.');
            clearCart(); router.push('/dashboard');
          }
        } catch {
          alert('Razorpay setup pending. Order placed as COD.');
          clearCart(); router.push('/dashboard');
        }
      } else {
        clearCart(); router.push('/dashboard');
      }
    } catch (err) {
      console.error('Order error:', err);
      alert('Failed to place order. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-10">
          {[{ n: 1, label: 'Shipping' }, { n: 2, label: 'Payment' }, { n: 3, label: 'Review' }].map((s, i) => (
            <React.Fragment key={s.n}>
              <button onClick={() => setStep(s.n)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${step >= s.n ? 'bg-violet-500/15 text-violet-400' : 'text-gray-500'}`}>
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= s.n ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white' : 'bg-white/10 text-gray-500'}`}>{s.n}</span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < 2 && <div className={`flex-1 h-px ${step > s.n ? 'bg-violet-500' : 'bg-white/10'}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="glass-card p-6 sm:p-8 animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6">Shipping Address</h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Street Address</label>
                    <input type="text" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} placeholder="123 Main Street" className="glass-input" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">City</label>
                      <input type="text" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} placeholder="Mumbai" className="glass-input" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">State</label>
                      <input type="text" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} placeholder="Maharashtra" className="glass-input" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">ZIP Code</label>
                      <input type="text" value={address.zipCode} onChange={(e) => setAddress({ ...address, zipCode: e.target.value })} placeholder="400001" className="glass-input" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Country</label>
                      <input type="text" value={address.country} disabled className="glass-input opacity-50" />
                    </div>
                  </div>
                  <button onClick={() => setStep(2)} className="btn-gradient !py-3 w-full sm:w-auto">Continue to Payment →</button>
                </div>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="glass-card p-6 sm:p-8 animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { id: 'razorpay', label: 'Razorpay', desc: 'Pay with UPI, Cards, Net Banking', icon: '💳' },
                    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: '💵' },
                  ].map((method) => (
                    <button key={method.id} onClick={() => setPaymentMethod(method.id)}
                      className={`w-full flex items-center gap-4 p-5 rounded-xl border transition-all text-left ${paymentMethod === method.id ? 'bg-violet-500/10 border-violet-500/30' : 'bg-white/5 border-white/5 hover:border-white/15'}`}>
                      <span className="text-2xl">{method.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{method.label}</p>
                        <p className="text-xs text-gray-500">{method.desc}</p>
                      </div>
                      {paymentMethod === method.id && <span className="ml-auto text-violet-400">✓</span>}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="btn-ghost !py-3">← Back</button>
                  <button onClick={() => setStep(3)} className="btn-gradient !py-3 flex-1 sm:flex-none">Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="glass-card p-6 sm:p-8 animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6">Order Review</h2>
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-400 mb-3">Shipping To</h3>
                  <div className="p-4 rounded-xl bg-white/5 text-sm text-gray-300">
                    <p>{address.street}</p>
                    <p>{address.city}, {address.state} {address.zipCode}</p>
                    <p>{address.country}</p>
                  </div>
                </div>
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-400 mb-3">Payment</h3>
                  <p className="text-sm text-gray-300">{paymentMethod === 'razorpay' ? '💳 Razorpay' : '💵 Cash on Delivery'}</p>
                </div>
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-400 mb-3">Items ({items.length})</h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item._id} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate">{item.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-medium text-white">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-ghost !py-3">← Back</button>
                  <button onClick={handlePlaceOrder} disabled={loading} className="btn-gradient !py-3.5 flex-1 text-base flex items-center justify-center gap-2">
                    {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : `Place Order • ₹${total.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="glass-card p-6 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-4">Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Subtotal</span><span className="text-white">₹{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Tax (GST)</span><span className="text-white">₹{tax.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Shipping</span><span className={shipping === 0 ? 'text-emerald-400' : 'text-white'}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
                <div className="border-t border-white/10 pt-3">
                  <div className="flex justify-between"><span className="font-bold text-white">Total</span><span className="text-lg font-bold gradient-text">₹{total.toLocaleString()}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
