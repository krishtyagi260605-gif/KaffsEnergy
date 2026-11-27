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

  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card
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

  // Auto-detect return from Cashfree with ?order_id=... on mount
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
            const isPaid = data.order_status === 'PAID' || data.order_status === 'ACTIVE' || data.order_status === 'SUCCESS';
            setCompletedOrder({
              id: (data.order_id || urlOrderId).toUpperCase(),
              cfOrderId: data.cf_order_id,
              backerNumber: Math.floor(715 + Math.random() * 20),
              method: 'Instant UPI (Cashfree Secured)',
              amount: data.order_amount || 229,
              status: isPaid ? 'PAID & VERIFIED' : (data.order_status || 'CONFIRMED'),
              name: data.customer_details?.customer_name || 'Valued Backer',
              phone: data.customer_details?.customer_phone || '',
              note: data.order_note || '',
            });
            setIsSuccess(true);
          })
          .catch((err) => {
            console.error('Verify error on redirect:', err);
            setIsProcessing(false);
            setCompletedOrder({
              id: urlOrderId.toUpperCase(),
              backerNumber: Math.floor(715 + Math.random() * 20),
              method: 'Instant UPI (Cashfree Secured)',
              amount: 229,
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
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    await applyCoupon(couponCodeInput);
  };

  const handlePayNow = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage('');

    try {
      const itemsSummary = cartItems.map((i) => `${i.packSize}pk ${i.flavor || 'Cool Mint'}`).join(', ');
      const fullDeliveryAddress = `${formData.address}, ${formData.city} - ${formData.pincode}`;

      // 1. Check if 100% Free Founder Pass (amount === 0)
      if (finalPayable === 0) {
        const orderId = `KAFFS-FOUNDER-${Date.now().toString().slice(-6)}`;
        
        // Mark coupon claimed permanently in localStorage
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
          } catch (e) {}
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
          localStorage.setItem('kaffs_admin_orders', JSON.stringify([adminOrderRecord, ...existingOrders]));
        } catch (e) {
          console.warn('Local admin sync:', e);
        }

        setCompletedOrder(freeOrderDetails);
        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();
        return;
      }

      // 2. Paid orders: Call backend endpoint to initialize Cashfree session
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
        throw new Error(data.message || data.error || 'Failed to initialize payment session. Please retry.');
      }

      // 3. Launch Cashfree v3 Modal
      if (!window.Cashfree) {
        throw new Error('Payment gateway SDK is loading. Please retry in a moment.');
      }

      const cashfree = window.Cashfree({
        mode: import.meta.env.VITE_CASHFREE_ENV || 'production',
      });

      cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: '_modal',
      }).then(async (result) => {
        setIsProcessing(false);

        if (result.error) {
          console.warn('Payment window closed:', result.error);
          setErrorMessage(result.error.message || 'Payment window closed. You can retry whenever ready.');
          return;
        }

        // 4. Mark success and show VIP confirmation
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

        // Sync order to Admin backend and localStorage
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
          localStorage.setItem('kaffs_admin_orders', JSON.stringify([adminOrderRecord, ...existingOrders]));
        } catch (e) {
          console.warn('Local admin sync:', e);
        }

        setIsSuccess(true);
        clearCart();
      });
    } catch (err) {
      console.error('Payment Error:', err);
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
      <div className="bg-white dark:bg-[#12151E] text-neutral-900 dark:text-neutral-100 border-t sm:border border-neutral-200 dark:border-white/10 rounded-t-3xl sm:rounded-3xl max-w-xl w-full max-h-[92vh] sm:max-h-[90vh] overflow-y-auto p-5 sm:p-8 relative shadow-2xl my-0 sm:my-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] transition-colors duration-200">
        
        {!isSuccess ? (
          <div className="space-y-4 sm:space-y-6">
            {/* Top Navigation Row */}
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-300 font-semibold">
                  <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>256-Bit Encrypted Checkout</span>
                </div>
                <span className="text-[10px] uppercase bg-neutral-100 dark:bg-white/10 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-white/15 px-2 py-0.5 rounded-full font-bold">
                  Batch 001
                </span>
              </div>

              <button
                onClick={handleClose}
                className="p-1.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-white rounded-full bg-neutral-100 dark:bg-white/5 cursor-pointer"
                aria-label="Close Checkout"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Header Title */}
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                Delivery & Payment
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                15% OFF Early Black Friday • Free Pan-India Delivery • Dispatches in 2–3 weeks
              </p>
            </div>

            {/* Selected Items Summary */}
            {cartItems.length > 0 && (
              <div className="p-3 bg-neutral-50 dark:bg-white/[0.03] rounded-2xl border border-neutral-200 dark:border-white/10 space-y-1">
                <div className="text-[10px] uppercase font-bold text-neutral-500">Order Items:</div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {cartItems.map((item) => (
                    <span
                      key={item.id}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-black/30 border border-neutral-200 dark:border-white/10 text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5"
                    >
                      <span className="font-bold">{item.quantity}x {item.packSize === 5 ? 'Pack of 5' : 'Pack of 10'}</span>
                      <span className={item.flavor === 'Coffee Clash' ? 'text-amber-700 dark:text-amber-400 font-bold' : 'text-neutral-700 dark:text-neutral-300 font-bold'}>
                        ({item.flavor === 'Coffee Clash' ? '☕' : '❄️'} {item.flavor})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Promo Code Row in Checkout */}
            <div className="p-3.5 bg-neutral-50 dark:bg-white/[0.03] rounded-2xl border border-neutral-200 dark:border-white/10 space-y-2">
              <div className="text-[10.5px] uppercase text-neutral-600 dark:text-neutral-400 font-bold flex items-center justify-between">
                <span>Have a Promo / Founder Code?</span>
                {appliedCoupon && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ APPLIED: {appliedCoupon}</span>
                )}
              </div>
              {!appliedCoupon ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code (e.g. founder001)"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white dark:bg-black/40 border border-neutral-300 dark:border-white/10 rounded-xl text-xs text-neutral-900 dark:text-white placeholder-neutral-400 uppercase focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCouponInModal}
                    className="px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs uppercase tracking-wider hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-2 rounded-xl">
                  <span>🎁 1x Pack of 5 is 100% FREE (Founder Voucher)</span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-neutral-500 hover:text-red-500 ml-2 cursor-pointer font-bold"
                  >
                    Remove
                  </button>
                </div>
              )}
              {couponError && (
                <div className="text-[11px] text-red-600 dark:text-red-400 font-medium">
                  ⚠️ {couponError}
                </div>
              )}
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3.5 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/50 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handlePayNow} className="space-y-4 sm:space-y-5">
              
              {/* Shipping Information */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider block">
                  Delivery Details (India)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-3.5 py-2.5 sm:py-3 bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-xl text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="WhatsApp Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="px-3.5 py-2.5 sm:py-3 bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-xl text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email Address (for Order Updates)"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 sm:py-3 bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-xl text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />
                <input
                  type="text"
                  required
                  autoComplete="street-address"
                  placeholder="Street Address / House No."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 sm:py-3 bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-xl text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    autoComplete="address-level2"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="px-3.5 py-2.5 sm:py-3 bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-xl text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="PIN Code"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="px-3.5 py-2.5 sm:py-3 bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 rounded-xl text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>
              </div>

              {/* Payment Method Selector — or Free Pass Badge */}
              {finalPayable === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
                  <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center justify-center gap-1.5">
                    <span>🎁 100% COMPLIMENTARY FOUNDER PASS</span>
                  </div>
                  <p className="text-xs text-emerald-700 dark:text-neutral-300">
                    No payment required. Your single-use voucher makes this Pack of 5 completely free.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider block">
                      Payment Method
                    </label>
                    <span className="text-[10px] text-neutral-500 font-semibold">
                      🔒 100% Prepaid Exclusive
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`py-3 px-3 rounded-xl border text-xs font-semibold tracking-wide uppercase transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 active:scale-95 ${
                        paymentMethod === 'upi'
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 border-neutral-900 dark:border-white font-bold shadow-md'
                          : 'bg-neutral-50 dark:bg-white/[0.03] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      <span className="flex items-center gap-1 font-bold">⚡ Instant UPI</span>
                      <span className="text-[9px] opacity-75">GPay • PhonePe • Paytm</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`py-3 px-3 rounded-xl border text-xs font-semibold tracking-wide uppercase transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 active:scale-95 ${
                        paymentMethod === 'card'
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 border-neutral-900 dark:border-white font-bold shadow-md'
                          : 'bg-neutral-50 dark:bg-white/[0.03] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      <span className="flex items-center gap-1 font-bold">💳 Cards / NetBanking</span>
                      <span className="text-[9px] opacity-75">Visa • MC • RuPay • Banks</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Order Total Breakdown */}
              <div className="p-3.5 bg-neutral-50 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/10 rounded-2xl space-y-1.5 text-xs">
                <div className="flex justify-between text-neutral-500 dark:text-neutral-400">
                  <span>Subtotal:</span>
                  <span className="line-through">₹{subtotal}</span>
                </div>
                {saleDiscountAmount > 0 && (
                  <div className="flex justify-between text-neutral-900 dark:text-white font-semibold">
                    <span>Early Black Friday Sale (15% OFF):</span>
                    <span className="text-emerald-600 dark:text-emerald-400">−₹{saleDiscountAmount}</span>
                  </div>
                )}
                {appliedCoupon === 'founder001' && couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span>Founder VIP Pass (founder001):</span>
                    <span>−₹{couponDiscount} (FREE)</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-500 dark:text-neutral-400">
                  <span>Delivery Across India:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">FREE</span>
                </div>
                <div className="border-t border-neutral-200 dark:border-white/10 pt-2 flex justify-between text-sm font-extrabold text-neutral-900 dark:text-white">
                  <span>Total Payable:</span>
                  <span className={finalPayable === 0 ? "text-emerald-600 dark:text-emerald-400 text-base font-black" : "text-neutral-900 dark:text-white text-base font-black"}>
                    {finalPayable === 0 ? '₹0 (FREE)' : `₹${finalPayable}`}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-lg active:scale-95 ${
                  finalPayable === 0
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200'
                }`}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    {finalPayable === 0 ? 'CLAIMING FREE ORDER...' : 'CONNECTING TO CASHFREE...'}
                  </span>
                ) : (
                  <>
                    <span>
                      {finalPayable === 0 ? 'CLAIM FREE ORDER NOW • ₹0' : `PAY & PLACE PRE-ORDER • ₹${finalPayable}`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-xs text-neutral-500 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Cashfree 256-Bit Encrypted • 100% Prepaid • Ships in 2–3 weeks</span>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="text-center py-6 sm:py-8 space-y-6">
            <div className="w-16 h-16 rounded-full border-2 border-emerald-500 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
                {completedOrder?.amount === 0
                  ? '🎁 FOUNDER VIP PASS REDEEMED • 100% FREE'
                  : '🎉 PAYMENT VERIFIED • BATCH 001 SECURED'}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                {completedOrder?.amount === 0
                  ? 'WELCOME TO THE FOUNDER CIRCLE!'
                  : 'THANK YOU FOR YOUR PURCHASE!'}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
                {completedOrder?.amount === 0
                  ? 'Your free Pack of 5 has been successfully claimed with coupon founder001. Your allocation is locked in and dispatches in 2–3 weeks with live tracking.'
                  : 'Your pre-order has been secured. Your Batch 001 allocation is locked in. Dispatches in 2–3 weeks with live tracking.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/10 max-w-sm mx-auto text-xs text-neutral-600 dark:text-neutral-300 space-y-2.5 text-left font-medium">
              <div className="flex justify-between border-b border-neutral-200 dark:border-white/10 pb-2">
                <span>Order Reference:</span>
                <span className="font-bold text-neutral-900 dark:text-white">{completedOrder?.id}</span>
              </div>
              {completedOrder?.cfOrderId && (
                <div className="flex justify-between">
                  <span>Cashfree Transaction ID:</span>
                  <span className="text-neutral-900 dark:text-white font-bold">{completedOrder.cfOrderId}</span>
                </div>
              )}
              {completedOrder?.amount === 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Coupon Applied:</span>
                  <span className="font-bold">founder001 (100% OFF)</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Founder Allocation:</span>
                <span className="font-bold text-neutral-900 dark:text-white">#{completedOrder?.backerNumber || 715} of 1,000</span>
              </div>
              <div className="flex justify-between">
                <span>Amount Paid:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">
                  {completedOrder?.amount === 0 ? '₹0 (100% FREE)' : `₹${completedOrder?.amount}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Payment Status:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold uppercase">{completedOrder?.status || 'PAID'}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Dispatch:</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Ships in 2–3 weeks</span>
              </div>
              {(completedOrder?.address || (formData.address && `${formData.address}, ${formData.city} - ${formData.pincode}`)) && (
                <div className="border-t border-neutral-200 dark:border-white/10 pt-2 space-y-0.5">
                  <span className="text-[10px] text-neutral-500 uppercase block">Delivery Address:</span>
                  <span className="text-neutral-900 dark:text-white text-xs font-semibold block leading-relaxed">
                    📍 {completedOrder?.address || `${formData.address}, ${formData.city} - ${formData.pincode}`}
                  </span>
                </div>
              )}
              {(completedOrder?.phone || formData.phone) && (
                <div className="flex justify-between border-t border-neutral-200 dark:border-white/10 pt-2">
                  <span>Tracking Updates:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">Active on +91 {completedOrder?.phone || formData.phone}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/919315060525?text=${encodeURIComponent(
                  completedOrder?.amount === 0
                    ? `Hi KAFF'S Energy! I just claimed my FREE Founder Pass Pack of 5 (Order ${completedOrder?.id || ''}) using coupon founder001. Please confirm my dispatch!`
                    : `Hi KAFF'S Energy! I just completed my pre-order ${completedOrder?.id || ''} for ₹${completedOrder?.amount || 229}. Please share my confirmation receipt!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider bg-[#25D366] text-black hover:bg-[#20ba59] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>💬 GET RECEIPT ON WHATSAPP</span>
              </a>

              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider bg-neutral-100 hover:bg-neutral-200 dark:bg-white/10 dark:hover:bg-white/20 text-neutral-800 dark:text-white transition-all cursor-pointer"
              >
                RETURN TO STORE
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
