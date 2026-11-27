import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Check } from './Icons';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    removeFromCart,
    updateQuantity,
    appliedCoupon,
    couponDiscount,
    couponError,
    applyCoupon,
    removeCoupon,
    subtotal,
    saleDiscountAmount,
    total,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setIsApplyingCoupon(true);
    await applyCoupon(couponInput);
    setIsApplyingCoupon(false);
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dim Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 w-full sm:max-w-md bg-white dark:bg-[#11141C] border-l border-neutral-200 dark:border-white/10 flex flex-col justify-between shadow-2xl z-10 transition-colors duration-200">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-neutral-200 dark:border-white/10 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400 flex items-center gap-1.5">
              <span>🖤</span>
              <span>Early Black Friday • 15% OFF Applied</span>
            </span>
            <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white">
              Your Shopping Bag
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-neutral-400 hover:text-neutral-700 dark:hover:text-white rounded-full bg-neutral-100 dark:bg-white/5 cursor-pointer transition-colors"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
              <div className="w-16 h-16 rounded-full border border-neutral-200 dark:border-white/10 flex items-center justify-center text-neutral-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Your Bag is Empty</h4>
                <p className="text-xs text-neutral-500">Choose a pack and flavor to get started.</p>
              </div>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemTotal = item.price * item.quantity;
              const itemDiscount = Math.round(itemTotal * 0.15);
              const itemSalePrice = itemTotal - itemDiscount;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-neutral-50 dark:bg-[#161A24] border border-neutral-200 dark:border-white/[0.06] flex items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                        {item.packSize === 5 ? 'Pack of 5' : 'Pack of 10'}
                      </h4>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        item.flavor === 'Coffee Clash'
                          ? 'border-amber-300 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40'
                          : 'border-neutral-300 dark:border-white/20 text-neutral-800 dark:text-neutral-200 bg-white dark:bg-white/10'
                      }`}>
                        {item.flavor === 'Coffee Clash' ? '☕' : '❄️'} {item.flavor || 'Cool Mint'}
                      </span>
                    </div>

                    <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                      {item.stripCount} Strips • 40mg Caffeine + L-Theanine
                    </div>
                    <div className="flex items-center gap-2 pt-0.5">
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">₹{itemSalePrice}</span>
                      <span className="text-[11px] text-neutral-400 line-through">₹{itemTotal}</span>
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 px-1.5 py-0.2 rounded">15% OFF</span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex items-center rounded-xl border border-neutral-300 dark:border-white/10 bg-white dark:bg-black/30">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-neutral-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-neutral-400 hover:text-red-500 p-1.5 transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-5 sm:p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] border-t border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#0E1017] space-y-4">

            {/* Coupon / Promo Code Input Section */}
            <div className="space-y-2 pt-1">
              {!appliedCoupon ? (
                <form onSubmit={handleApply} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon / Promo Code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 bg-white dark:bg-[#161A24] border border-neutral-300 dark:border-white/10 rounded-xl text-xs text-neutral-900 dark:text-white placeholder-neutral-400 uppercase focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                  <button
                    type="submit"
                    disabled={isApplyingCoupon || !couponInput.trim()}
                    className="px-4 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs uppercase hover:bg-neutral-800 disabled:opacity-40 transition-all cursor-pointer"
                  >
                    {isApplyingCoupon ? '...' : 'Apply'}
                  </button>
                </form>
              ) : (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                      <Check className="w-3.5 h-3.5" />
                      <span>CODE: {appliedCoupon}</span>
                    </div>
                    <div className="text-[11px] text-emerald-600 dark:text-emerald-300">
                      🎁 1x Pack of 5 is 100% FREE (Founder VIP Voucher)
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-neutral-400 hover:text-red-500 p-1 cursor-pointer"
                    title="Remove coupon"
                  >
                    ✕
                  </button>
                </div>
              )}

              {couponError && (
                <p className="text-[11px] text-red-600 dark:text-red-400 font-medium">
                  ⚠️ {couponError}
                </p>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400 pt-1 border-t border-neutral-200 dark:border-white/10">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-neutral-400 line-through">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-neutral-900 dark:text-white font-semibold">
                <span>Early Black Friday (15% OFF)</span>
                <span className="text-emerald-600 dark:text-emerald-400">−₹{saleDiscountAmount}</span>
              </div>
              {appliedCoupon === 'founder001' && couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Founder Voucher (founder001)</span>
                  <span>−₹{couponDiscount} (FREE)</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Across India</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-neutral-900 dark:text-white pt-2 border-t border-neutral-200 dark:border-white/10">
                <span>Total Payable</span>
                <span className={total === 0 ? "text-emerald-600 dark:text-emerald-400 text-lg font-black" : "text-neutral-900 dark:text-white"}>
                  {total === 0 ? '₹0 (FREE)' : `₹${total}`}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 ${
                total === 0
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200'
              }`}
            >
              <span>{total === 0 ? 'CLAIM FREE ORDER • ₹0' : `PROCEED TO CHECKOUT • ₹${total}`}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="text-[11px] text-neutral-500 text-center font-medium">
              {total === 0 ? '✨ 100% Free VIP Allocation' : '🔒 Secure Checkout • Cashfree Encrypted • Free Delivery'}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
