import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from './Icons';

function ProductCard({ sku, onAddToCart }) {
  const [selectedFlavor, setSelectedFlavor] = useState('Cool Mint');
  const currentImage =
    selectedFlavor === 'Coffee Clash' ? sku.coffeeImage : sku.image;

  return (
    <div className="rounded-3xl bg-[#F5F7FA] dark:bg-[#0F1722] border border-slate-200/60 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-slate-300 dark:hover:border-white/20">
      {/* Top Badge */}
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="font-semibold text-slate-500 dark:text-slate-400">
          {sku.strips} Strips • 40mg each
        </span>
        {sku.badge && (
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
              sku.isFeatured
                ? 'bg-[#4AD0EE]/20 text-[#097B96] dark:text-[#4AD0EE]'
                : 'bg-white dark:bg-white/10 text-slate-600 dark:text-slate-300'
            }`}
          >
            {sku.badge}
          </span>
        )}
      </div>

      {/* Seamless Floating Product Box (No Split Black Rectangle) */}
      <div className="relative h-56 sm:h-64 w-full flex items-center justify-center my-4">
        <img
          key={`${sku.id}-${selectedFlavor}`}
          src={currentImage}
          alt={`${sku.title} - ${selectedFlavor}`}
          className="animate-kaffs-enter h-full w-auto max-h-[225px] object-contain drop-shadow-[0_18px_22px_rgba(10,18,28,0.18)] dark:drop-shadow-[0_20px_28px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Simple Human Details & Selector */}
      <div className="space-y-4 pt-2">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-[#0A121C] dark:text-white">
              {sku.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {sku.saleUnitPrice} • Free Delivery
            </p>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-baseline justify-end gap-2">
              <span className="text-xs text-slate-400 line-through">₹{sku.price}</span>
              <span className="text-2xl font-extrabold text-[#0A121C] dark:text-white">
                ₹{sku.salePrice}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#0E92B2] dark:text-[#4AD0EE]">
              15% OFF
            </span>
          </div>
        </div>

        {/* Minimal Flavor Switch */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedFlavor('Cool Mint')}
            className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer border ${
              selectedFlavor === 'Cool Mint'
                ? 'bg-white dark:bg-[#4AD0EE]/15 text-[#0A121C] dark:text-[#4AD0EE] border-[#0E92B2] dark:border-[#4AD0EE] shadow-2xs'
                : 'bg-white/60 dark:bg-white/[0.03] border-slate-200/70 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#19B6D8]" />
            <span>Cool Mint</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedFlavor('Coffee Clash')}
            className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer border ${
              selectedFlavor === 'Coffee Clash'
                ? 'bg-white dark:bg-amber-500/15 text-[#0A121C] dark:text-amber-300 border-amber-500 dark:border-amber-400 shadow-2xs'
                : 'bg-white/60 dark:bg-white/[0.03] border-slate-200/70 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Coffee Clash</span>
          </button>
        </div>

        <button
          onClick={() => onAddToCart(sku, selectedFlavor)}
          className="w-full py-3.5 rounded-full font-bold text-xs bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Bag — ₹{sku.salePrice}</span>
        </button>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const { addToCart, setIsCartOpen } = useCart();

  const skus = [
    {
      id: 'kaffs-5',
      title: 'Starter Pack',
      price: 229,
      salePrice: 195,
      strips: 5,
      saleUnitPrice: '₹39 / strip',
      badge: 'Starter',
      image: '/brand/box-5-mint.png',
      coffeeImage: '/brand/box-5-coffee.png',
      isFeatured: false,
    },
    {
      id: 'kaffs-10',
      title: 'Power Pack',
      price: 399,
      salePrice: 339,
      strips: 10,
      saleUnitPrice: '₹33.90 / strip',
      badge: 'Best Value',
      image: '/brand/box-10-mint.png',
      coffeeImage: '/brand/box-10-coffee.png',
      isFeatured: true,
    },
  ];

  const handleAdd = (sku, selectedFlavor) => {
    addToCart(
      {
        id: sku.id,
        name: "KAFF'S energy",
        caffeine: '40mg',
        badge: sku.badge,
        color: selectedFlavor === 'Coffee Clash' ? 'amber' : 'cyan',
      },
      sku.strips,
      selectedFlavor || 'Cool Mint',
      sku.price
    );
    setIsCartOpen(true);
  };

  return (
    <section
      id="shop"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/70 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
            Shop Packs
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white">
            Choose your pack & flavor
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            15% Early Black Friday discount applied automatically. Free shipping across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {skus.map((sku) => (
            <ProductCard
              key={sku.id}
              sku={sku}
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
