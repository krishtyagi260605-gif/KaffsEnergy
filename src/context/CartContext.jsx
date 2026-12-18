import React, { createContext, useContext, useState, useEffect } from 'react';
import { PACK_10_MRP, PACK_10_STRIPS } from '../data/packaging';

// Early Black Friday Sale: flat 15% off on all orders — applied automatically (₹469 -> ₹399)
const SALE_DISCOUNT_PERCENT = 15;

const defaultContext = {
  cartItems: [],
  isCartOpen: false,
  setIsCartOpen: () => {},
  isCheckoutOpen: false,
  setIsCheckoutOpen: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  appliedCoupon: null,
  couponDiscount: 0,
  couponError: '',
  applyCoupon: () => {},
  removeCoupon: () => {},
  subtotal: 0,
  saleDiscountAmount: 0,
  discountAmount: 0,
  shippingFee: 0,
  total: 0,
  totalItemCount: 0,
};

const CartContext = createContext(defaultContext);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('kaffs_cart');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      // Filter out discontinued 5-pack entries and normalize Pack of 10 MRP to ₹469
      return parsed
        .filter((item) => item && item.packSize === 10)
        .map((item) => ({
          ...item,
          price: PACK_10_MRP,
          stripCount: PACK_10_STRIPS,
        }));
    } catch (e) {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      return localStorage.getItem('kaffs_applied_coupon') || null;
    } catch (e) {
      return null;
    }
  });
  const [couponError, setCouponError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('kaffs_cart', JSON.stringify(cartItems));
    } catch (e) {}
  }, [cartItems]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem('kaffs_applied_coupon', appliedCoupon);
      } else {
        localStorage.removeItem('kaffs_applied_coupon');
      }
    } catch (e) {}
  }, [appliedCoupon]);

  const addToCart = (product, packSize = PACK_10_STRIPS, flavor = 'Cool Mint', price = PACK_10_MRP) => {
    const selectedFlavor = flavor || 'Cool Mint';
    const normalizedPack = PACK_10_STRIPS;
    const normalizedPrice = price || PACK_10_MRP;
    setCartItems((prev) => {
      const itemId = `${product.id}-${normalizedPack}-${selectedFlavor}`;
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          name: "KAFF'S energy",
          caffeine: '40mg',
          packSize: normalizedPack,
          stripCount: normalizedPack,
          flavor: selectedFlavor,
          price: normalizedPrice,
          quantity: 1,
          badge: '10 STRIPS PACK',
          color: selectedFlavor === 'Coffee Clash' ? 'brown' : 'mint',
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = 0;
  const saleDiscountAmount =
    cartItems.length > 0 ? Math.round(subtotal * (SALE_DISCOUNT_PERCENT / 100)) : 0;

  let couponDiscount = 0;
  if (appliedCoupon === 'founder001') {
    const pack10Item = cartItems.find((item) => item.packSize === PACK_10_STRIPS) || cartItems[0];
    if (pack10Item) {
      const packSalePrice =
        pack10Item.price - Math.round(pack10Item.price * (SALE_DISCOUNT_PERCENT / 100));
      couponDiscount = packSalePrice;
    }
  }

  const applyCoupon = async (code) => {
    setCouponError('');
    if (!code || !code.trim()) {
      setCouponError('Please enter a coupon code.');
      return false;
    }
    const cleanCode = code.trim().toLowerCase();

    if (cleanCode === 'founder001') {
      const localClaimed = localStorage.getItem('kaffs_coupon_founder001_claimed');
      if (localClaimed === 'true') {
        setCouponError('This promo code has already been used.');
        return false;
      }

      try {
        const res = await fetch(`/api/check-coupon?code=founder001`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.claimed) {
            localStorage.setItem('kaffs_coupon_founder001_claimed', 'true');
            setCouponError('This promo code has already been used.');
            return false;
          }
        }
      } catch (e) {
        // Fallback to local check
      }

      if (cartItems.length === 0) {
        addToCart(
          {
            id: 'kaffs-10-mint',
            name: "KAFF'S energy",
            caffeine: '40mg',
          },
          PACK_10_STRIPS,
          'Cool Mint',
          PACK_10_MRP
        );
      }

      setAppliedCoupon('founder001');
      return true;
    } else {
      setCouponError('Invalid promo code. Please check and try again.');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  const discountAmount = saleDiscountAmount + couponDiscount;
  const total = Math.max(0, subtotal + shippingFee - discountAmount);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        appliedCoupon,
        couponDiscount,
        couponError,
        applyCoupon,
        removeCoupon,
        subtotal,
        saleDiscountAmount,
        discountAmount,
        shippingFee,
        total,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  return context || defaultContext;
}
