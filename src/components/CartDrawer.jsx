import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Check } from './Icons';

function getItemImage(packSize, flavor) {
  if (packSize === 10) {
    return flavor === 'Coffee Clash'
      ? '/brand/box-10-coffee.png'
      : '/brand/box-10-mint.png';
  }
  return flavor === 'Coffee Clash'
    ? '/brand/box-5-coffee.png'
    : '/brand/box-5-mint.png';
}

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
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 w-full sm:max-w-md bg-white dark:bg-[#0B111A] border-l border-slate-200 dark:border-white/10 flex flex-col justify-between shadow-2xl z-10 transition-colors duration-200">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[11px] font-bold text-[#0E92B2] dark:text-[#4AD0EE] uppercase tracking-wider">
              Early Black Friday • 15% OFF
            </span>
            <h3 className="text-lg font-extrabold text-[#0A121C] dark:text-white">
              Your Bag
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-full bg-slate-100 dark:bg-white/5 cursor-pointer"
            aria-label="Close Bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Bag Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
              <div className="w-14 h-14 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#0A121C] dark:text-white">Your bag is empty</h4>
                <p className="text-xs text-slate-500">Pick Cool Mint or Coffee Clash to start.</p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  const el = document.getElementById('shop');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-full bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C] text-xs font-bold cursor-pointer"
              >
                Browse Packs
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemTotal = item.price * item.quantity;
              const itemDiscount = Math.round(itemTotal * 0.15);
              const itemSalePrice = itemTotal - itemDiscount;
              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#F7F9FB] dark:bg-[#111924] border border-slate-200 dark:border-white/[0.08] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-14 rounded-xl bg-[#EEF2F6] dark:bg-[#131C28] border border-slate-200/70 dark:border-white/10 p-1.5 overflow-hidden shrink-0 flex items-center justify-center">
                      <img
                        src={getItemImage(item.packSize, item.flavor)}
                        alt={item.flavor}
                        className="w-full h-full object-contain drop-shadow-sm"
                      />
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-sm font-bold text-[#0A121C] dark:text-white">
                          {item.packSize === 5 ? 'Starter Pack (5)' : 'Power Pack (10)'}
                        </h4>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            item.flavor === 'Coffee Clash'
                              ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                              : 'bg-[#4AD0EE]/20 text-[#097B96] dark:text-[#4AD0EE]'
                          }`}
                        >
                          {item.flavor || 'Cool Mint'}
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        40mg Natural Caffeine
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#0A121C] dark:text-white">
                          ₹{itemSalePrice}
                        </span>
                        <span className="text-[11px] text-slate-400 line-through">₹{itemTotal}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="flex items-center rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-black/30">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 text-slate-500 hover:text-[#0A121C] dark:hover:text-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#0A121C] dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 text-slate-500 hover:text-[#0A121C] dark:hover:text-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 p-1.5 cursor-pointer"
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

        {/* Footer & Summary */}
        {cartItems.length > 0 && (
          <div className="p-5 sm:p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] border-t border-slate-200 dark:border-white/10 bg-[#F7F9FB] dark:bg-[#080D14] space-y-4">
            {/* Silent Promo Code Field */}
            <div className="space-y-1.5">
              {!appliedCoupon ? (
                <form onSubmit={handleApply} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Have a promo code?"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 bg-white dark:bg-[#111924] border border-slate-300 dark:border-white/15 rounded-xl text-xs text-[#0A121C] dark:text-white placeholder-slate-400 uppercase focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                  <button
                    type="submit"
                    disabled={isApplyingCoupon || !couponInput.trim()}
                    className="px-4 py-2.5 rounded-xl bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C] font-bold text-xs uppercase disabled:opacity-40 cursor-pointer"
                  >
                    {isApplyingCoupon ? '...' : 'Apply'}
                  </button>
                </form>
              ) : (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                      <Check className="w-3.5 h-3.5" />
                      <span>Promo Applied: {appliedCoupon}</span>
                    </div>
                    <div className="text-[11px] text-emerald-600 dark:text-emerald-300">
                      1x Pack of 5 covered 100%
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-slate-400 hover:text-red-500 p-1 cursor-pointer"
                    title="Remove code"
                  >
                    ✕
                  </button>
                </div>
              )}

              {couponError && (
                <p className="text-[11px] text-red-600 dark:text-red-400 font-medium">
                  {couponError}
                </p>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-white/10">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-400 line-through">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#0A121C] dark:text-white font-semibold">
                <span>Early Black Friday (15% OFF)</span>
                <span className="text-[#0E92B2] dark:text-[#4AD0EE]">−₹{saleDiscountAmount}</span>
              </div>
              {appliedCoupon && couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Promo ({appliedCoupon})</span>
                  <span>−₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Pan-India Shipping</span>
                <span className="text-[#0E92B2] dark:text-[#4AD0EE] font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#0A121C] dark:text-white pt-2 border-t border-slate-200 dark:border-white/10">
                <span>Total</span>
                <span className={total === 0 ? 'text-emerald-600 dark:text-emerald-400 font-black' : ''}>
                  {total === 0 ? '₹0 (FREE)' : `₹${total}`}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className={`w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95 ${
                total === 0
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2]'
              }`}
            >
              <span>{total === 0 ? 'Complete Order • ₹0' : `Checkout Now • ₹${total}`}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
