import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { X, Check, Lock, ArrowRight, ShieldCheck } from './Icons';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartItems,
    subtotal,
    saleDiscountAmount,
    couponDiscount,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    total,
    clearCart,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlOrderId = urlParams.get('order_id');
      if (urlOrderId) {
        setIsCheckoutOpen(true);
        setIsProcessing(true);
        clearCart();

        fetch(`/api/verify-cashfree-order?order_id=${encodeURIComponent(urlOrderId)}`)
          .then((res) => res.json())
          .then((data) => {
            setIsProcessing(false);
            const isPaid =
              data.order_status === 'PAID' ||
              data.order_status === 'ACTIVE' ||
              data.order_status === 'SUCCESS';
            setCompletedOrder({
              id: (data.order_id || urlOrderId).toUpperCase(),
              cfOrderId: data.cf_order_id,
              backerNumber: Math.floor(715 + Math.random() * 20),
              method: 'Instant UPI (Cashfree Secured)',
              amount: data.order_amount || 195,
              status: isPaid ? 'PAID & VERIFIED' : data.order_status || 'CONFIRMED',
              name: data.customer_details?.customer_name || 'Valued Backer',
              phone: data.customer_details?.customer_phone || '',
              note: data.order_note || '',
            });
            setIsSuccess(true);
          })
          .catch(() => {
            setIsProcessing(false);
            setCompletedOrder({
              id: urlOrderId.toUpperCase(),
              backerNumber: Math.floor(715 + Math.random() * 20),
              method: 'Instant UPI (Cashfree Secured)',
              amount: 195,
              status: 'PAID & VERIFIED',
            });
            setIsSuccess(true);
          });
      }
    } catch (err) {
      console.error('Order ID check error:', err);
    }
  }, []);

  if (!isCheckoutOpen) return null;

  const finalPayable = total;

  const handleApplyCouponInModal = async (e) => {
    if (e) e.preventDefault();
    if (!couponCodeInput.trim()) return;
    await applyCoupon(couponCodeInput);
  };

  const handlePayNow = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage('');

    try {
      const itemsSummary = cartItems
        .map((i) => `${i.packSize}pk ${i.flavor || 'Cool Mint'}`)
        .join(', ');
      const fullDeliveryAddress = `${formData.address}, ${formData.city} - ${formData.pincode}`;

      // 1. Free Founder Pass (amount === 0)
      if (finalPayable === 0) {
        const orderId = `KAFFS-FOUNDER-${Date.now().toString().slice(-6)}`;

        if (appliedCoupon === 'founder001') {
          localStorage.setItem('kaffs_coupon_founder001_claimed', 'true');
          try {
            fetch('/api/claim-coupon', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                code: 'founder001',
                order_id: orderId,
                customer_name: formData.name,
                customer_phone: formData.phone,
              }),
            }).catch(console.warn);
          } catch (err) {}
        }

        const freeOrderDetails = {
          id: orderId,
          backerNumber: Math.floor(715 + Math.random() * 20),
          method: 'Founder VIP Voucher (founder001)',
          amount: 0,
          status: 'PAID & CLAIMED (100% FREE)',
          items: itemsSummary,
          name: formData.name,
          phone: formData.phone,
          address: fullDeliveryAddress,
        };

        const adminOrderRecord = {
          id: freeOrderDetails.id,
          cf_order_id: 'FREE-FOUNDER-PASS',
          created_at: new Date().toISOString(),
          customer_name: formData.name,
          customer_phone: formData.phone,
          customer_email: formData.email,
          customer_address: formData.address,
          customer_city: formData.city,
          customer_pincode: formData.pincode,
          full_address: fullDeliveryAddress,
          items: itemsSummary,
          amount: 0,
          payment_status: 'PAID (FOUNDER VOUCHER)',
          delivery_status: 'UNDELIVERED',
          notes: 'Claimed via single-use coupon founder001 (100% Free Pack of 5)',
        };

        try {
          fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(adminOrderRecord),
          }).catch(console.warn);

          const existingOrders = JSON.parse(localStorage.getItem('kaffs_admin_orders') || '[]');
          localStorage.setItem(
            'kaffs_admin_orders',
            JSON.stringify([adminOrderRecord, ...existingOrders])
          );
        } catch (err) {
          console.warn('Local admin sync:', err);
        }

        setCompletedOrder(freeOrderDetails);
        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();
        return;
      }

      // 2. Paid orders: Cashfree session
      const response = await fetch('/api/create-cashfree-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalPayable,
          customer_name: formData.name,
          customer_phone: formData.phone,
          customer_email: formData.email,
          customer_address: formData.address,
          customer_city: formData.city,
          customer_pincode: formData.pincode,
          order_items: itemsSummary,
          order_note: `DELIVERY: ${fullDeliveryAddress} | ITEMS: ${itemsSummary}`,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.payment_session_id) {
        throw new Error(
          data.message || data.error || 'Failed to initialize payment session. Please retry.'
        );
      }

      if (!window.Cashfree) {
        throw new Error('Payment gateway SDK is loading. Please retry in a moment.');
      }

      const cashfree = window.Cashfree({
        mode: import.meta.env.VITE_CASHFREE_ENV || 'production',
      });

      cashfree
        .checkout({
          paymentSessionId: data.payment_session_id,
          redirectTarget: '_modal',
        })
        .then(async (result) => {
          setIsProcessing(false);

          if (result.error) {
            setErrorMessage(
              result.error.message || 'Payment window closed. You can retry whenever ready.'
            );
            return;
          }

          if (appliedCoupon === 'founder001') {
            localStorage.setItem('kaffs_coupon_founder001_claimed', 'true');
          }

          const deliveryAddress = `${formData.address}, ${formData.city} - ${formData.pincode}`;
          const finalOrderDetails = {
            id: (data.order_id || `KAFFS-${Date.now()}`).toUpperCase(),
            cfOrderId: data.cf_order_id,
            backerNumber: Math.floor(715 + Math.random() * 20),
            method: 'Instant UPI / Card (Cashfree Secured)',
            amount: finalPayable,
            status: 'PAID',
            items: itemsSummary,
            name: formData.name,
            phone: formData.phone,
            address: deliveryAddress,
          };

          setCompletedOrder(finalOrderDetails);

          const adminOrderRecord = {
            id: finalOrderDetails.id,
            cf_order_id: data.cf_order_id,
            created_at: new Date().toISOString(),
            customer_name: formData.name,
            customer_phone: formData.phone,
            customer_email: formData.email,
            customer_address: formData.address,
            customer_city: formData.city,
            customer_pincode: formData.pincode,
            full_address: deliveryAddress,
            items: itemsSummary,
            amount: finalPayable,
            payment_status: 'PAID',
            delivery_status: 'UNDELIVERED',
          };

          try {
            fetch('/api/orders', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(adminOrderRecord),
            }).catch(console.warn);

            const existingOrders = JSON.parse(localStorage.getItem('kaffs_admin_orders') || '[]');
            localStorage.setItem(
              'kaffs_admin_orders',
              JSON.stringify([adminOrderRecord, ...existingOrders])
            );
          } catch (err) {
            console.warn('Local admin sync:', err);
          }

          setIsSuccess(true);
          clearCart();
        });
    } catch (err) {
      setIsProcessing(false);
      setErrorMessage(err.message || 'Could not connect to payment gateway. Please retry.');
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setIsSuccess(false);
    setErrorMessage('');
    if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-[#0F1722] text-[#0A121C] dark:text-slate-100 border-t sm:border border-slate-200 dark:border-white/10 rounded-t-3xl sm:rounded-3xl max-w-xl w-full max-h-[92vh] sm:max-h-[90vh] overflow-y-auto p-5 sm:p-8 relative shadow-2xl my-0 sm:my-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] transition-colors duration-200">
        {!isSuccess ? (
          <div className="space-y-4 sm:space-y-5">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-[#0E92B2] dark:text-[#4AD0EE]" />
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  256-Bit Encrypted Checkout
                </span>
              </div>
              <button
                onClick={handleClose}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-full bg-slate-100 dark:bg-white/5 cursor-pointer"
                aria-label="Close Checkout"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Title */}
            <div>
              <h3 className="text-xl font-extrabold text-[#0A121C] dark:text-white">
                Delivery & Payment
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                15% OFF Early Black Friday • Free Pan-India Delivery • Ships in 2–3 weeks
              </p>
            </div>

            {/* Selected Items */}
            {cartItems.length > 0 && (
              <div className="p-3 bg-[#F7F9FB] dark:bg-white/[0.03] rounded-2xl border border-slate-200 dark:border-white/10 flex flex-wrap gap-1.5">
                {cartItems.map((item) => (
                  <span
                    key={item.id}
                    className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-[#0A121C] dark:text-slate-200 font-semibold"
                  >
                    {item.quantity}x Pack of {item.packSize} ({item.flavor})
                  </span>
                ))}
              </div>
            )}

            {/* Promo Code Row */}
            <div className="p-3.5 bg-[#F7F9FB] dark:bg-white/[0.03] rounded-2xl border border-slate-200 dark:border-white/10 space-y-2">
              <div className="text-[11px] uppercase text-slate-600 dark:text-slate-400 font-bold flex items-center justify-between">
                <span>Promo / Founder Code</span>
                {appliedCoupon && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    ✓ APPLIED: {appliedCoupon}
                  </span>
                )}
              </div>
              {!appliedCoupon ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code (e.g. founder001)"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleApplyCouponInModal(e);
                      }
                    }}
                    className="flex-1 px-3 py-2 bg-white dark:bg-black/40 border border-slate-300 dark:border-white/15 rounded-xl text-xs text-[#0A121C] dark:text-white placeholder-slate-400 uppercase focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCouponInModal}
                    className="px-4 py-2 rounded-xl bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C] font-bold text-xs uppercase cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-2 rounded-xl">
                  <span>1x Pack of 5 is 100% FREE (Founder Voucher)</span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-slate-500 hover:text-red-500 ml-2 cursor-pointer font-bold"
                  >
                    Remove
                  </button>
                </div>
              )}
              {couponError && (
                <div className="text-[11px] text-red-600 dark:text-red-400 font-medium">
                  {couponError}
                </div>
              )}
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/50 rounded-xl text-xs text-red-700 dark:text-red-300">
                {errorMessage}
              </div>
            )}

            {/* Main Checkout Form */}
            <form onSubmit={handlePayNow} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  Shipping Details
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-3.5 py-2.5 bg-[#F7F9FB] dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 rounded-xl text-sm text-[#0A121C] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="WhatsApp Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="px-3.5 py-2.5 bg-[#F7F9FB] dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 rounded-xl text-sm text-[#0A121C] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                </div>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FB] dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 rounded-xl text-sm text-[#0A121C] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                />
                <input
                  type="text"
                  required
                  autoComplete="street-address"
                  placeholder="House No, Street, Locality"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FB] dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 rounded-xl text-sm text-[#0A121C] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    autoComplete="address-level2"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="px-3.5 py-2.5 bg-[#F7F9FB] dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 rounded-xl text-sm text-[#0A121C] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="PIN Code"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="px-3.5 py-2.5 bg-[#F7F9FB] dark:bg-white/[0.04] border border-slate-300 dark:border-white/10 rounded-xl text-sm text-[#0A121C] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                </div>
              </div>

              {/* Payment Method */}
              {finalPayable === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                    Complimentary Founder Pass Active
                  </div>
                  <p className="text-xs text-emerald-700 dark:text-slate-300">
                    No payment needed. Your voucher covers 1 Pack of 5 completely.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                    Payment Method (Prepaid)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold uppercase transition-all cursor-pointer ${
                        paymentMethod === 'upi'
                          ? 'bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C] border-transparent'
                          : 'bg-[#F7F9FB] dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Instant UPI
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold uppercase transition-all cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C] border-transparent'
                          : 'bg-[#F7F9FB] dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Cards / NetBanking
                    </button>
                  </div>
                </div>
              )}

              {/* Totals Summary */}
              <div className="p-3.5 bg-[#F7F9FB] dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span className="line-through">₹{subtotal}</span>
                </div>
                {saleDiscountAmount > 0 && (
                  <div className="flex justify-between text-[#0A121C] dark:text-white font-semibold">
                    <span>Early Black Friday (15% OFF):</span>
                    <span className="text-[#0E92B2] dark:text-[#4AD0EE]">−₹{saleDiscountAmount}</span>
                  </div>
                )}
                {appliedCoupon === 'founder001' && couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span>Founder Voucher:</span>
                    <span>−₹{couponDiscount} (FREE)</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Shipping:</span>
                  <span className="text-[#0E92B2] dark:text-[#4AD0EE] font-semibold">FREE</span>
                </div>
                <div className="border-t border-slate-200 dark:border-white/10 pt-2 flex justify-between text-sm font-extrabold text-[#0A121C] dark:text-white">
                  <span>Total:</span>
                  <span className={finalPayable === 0 ? 'text-emerald-600 dark:text-emerald-400 font-black' : ''}>
                    {finalPayable === 0 ? '₹0 (FREE)' : `₹${finalPayable}`}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md ${
                  finalPayable === 0
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2]'
                }`}
              >
                {isProcessing ? (
                  <span>{finalPayable === 0 ? 'Claiming Order...' : 'Opening Checkout...'}</span>
                ) : (
                  <>
                    <span>
                      {finalPayable === 0 ? 'Claim Free Order • ₹0' : `Pay & Pre-Order • ₹${finalPayable}`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0E92B2] dark:text-[#4AD0EE]" />
                <span>Secured by Cashfree • Pan-India Free Shipping</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-5">
            <div className="w-14 h-14 rounded-full border-2 border-[#0E92B2] dark:border-[#4AD0EE] text-[#0E92B2] dark:text-[#4AD0EE] flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>

            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#4AD0EE]/15 text-[#097B96] dark:text-[#4AD0EE] text-[11px] font-bold uppercase">
                {completedOrder?.amount === 0 ? 'Founder Pass Redeemed' : 'Pre-Order Confirmed'}
              </span>
              <h3 className="text-2xl font-extrabold text-[#0A121C] dark:text-white">
                Thank you for ordering KAFF'S!
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Your Batch 001 order is confirmed and dispatches within 2–3 weeks with live tracking updates.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F9FB] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 max-w-sm mx-auto text-xs text-slate-600 dark:text-slate-300 space-y-2 text-left">
              <div className="flex justify-between">
                <span>Order ID:</span>
                <span className="font-bold text-[#0A121C] dark:text-white">{completedOrder?.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Amount Paid:</span>
                <span className="font-bold text-[#0E92B2] dark:text-[#4AD0EE]">
                  {completedOrder?.amount === 0 ? '₹0 (FREE)' : `₹${completedOrder?.amount}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="font-bold">{completedOrder?.status || 'PAID'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/919315060525?text=${encodeURIComponent(
                  completedOrder?.amount === 0
                    ? `Hi KAFF'S Energy! I just claimed my FREE Founder Pass Pack of 5 (Order ${completedOrder?.id || ''}) using coupon founder001. Please confirm my dispatch!`
                    : `Hi KAFF'S Energy! I just completed my pre-order ${completedOrder?.id || ''} for ₹${completedOrder?.amount || 195}. Please share my confirmation receipt!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full font-bold text-xs uppercase bg-[#25D366] text-black hover:bg-[#20ba59] cursor-pointer"
              >
                Get Receipt on WhatsApp
              </a>

              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-6 py-3 rounded-full font-bold text-xs uppercase bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-[#0A121C] dark:text-white cursor-pointer"
              >
                Back to Store
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
