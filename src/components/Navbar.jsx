import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { ShoppingBag, Menu, X, Sun, Moon, Monitor } from './Icons';

export default function Navbar() {
  const { totalItemCount, setIsCartOpen } = useCart();
  const { theme, effectiveTheme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      
      {/* Top Announcement Bar */}
      <div className="bg-neutral-900 text-white dark:bg-black dark:text-neutral-200 py-2 px-4 text-center border-b border-neutral-800 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-3 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 bg-neutral-800 dark:bg-white/10 text-neutral-200 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
            Batch 001
          </span>
          <span className="hidden sm:inline text-neutral-500">•</span>
          <span className="font-semibold text-neutral-100">Early Black Friday: Flat 15% OFF</span>
          <span className="hidden md:inline text-neutral-400">
            (5-Pack ₹195 • 10-Pack ₹339)
          </span>
          <span className="hidden sm:inline text-neutral-500">•</span>
          <span className="text-emerald-400 font-medium">Free Delivery</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header
        className={`transition-all duration-200 ${
          scrolled
            ? 'bg-white/90 dark:bg-[#0B0D12]/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-white/[0.08] py-3.5 shadow-sm'
            : 'bg-white/60 dark:bg-[#0B0D12]/60 backdrop-blur-sm border-b border-neutral-200/40 dark:border-white/[0.04] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-baseline gap-2 group text-left cursor-pointer active:scale-95 transition-transform"
          >
            <span className="text-2xl font-black tracking-tight text-neutral-900 dark:text-white">
              KAFF'S
            </span>
            <span className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 dark:text-neutral-400 uppercase">
              ENERGY
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
            <button
              onClick={() => scrollToSection('situations')}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              When to Use
            </button>
            <button
              onClick={() => scrollToSection('shop')}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer py-1 flex items-center gap-1.5"
            >
              <span>Shop Packs</span>
              <span className="px-1.5 py-0.2 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded text-[9.5px] font-bold">15% OFF</span>
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer py-1 flex items-center gap-1"
            >
              <span>Reviews</span>
              <span className="text-amber-500">★ 4.9</span>
              <span className="text-neutral-400 text-[10px]">(21)</span>
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('specifications')}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              Formula Facts
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              FAQ
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Theme Toggle Button (Light / Dark / Auto) */}
            <button
              onClick={cycleTheme}
              className="p-2 rounded-full border border-neutral-200 dark:border-white/15 bg-neutral-100 dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-white transition-all cursor-pointer shadow-xs"
              title={`Theme: ${theme} (Click to toggle Light / Dark / System)`}
            >
              {theme === 'system' ? (
                <Monitor className="w-4 h-4" />
              ) : effectiveTheme === 'dark' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
            </button>

            {/* Cart Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full border border-neutral-200 dark:border-white/15 bg-neutral-100 dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white transition-all cursor-pointer shadow-xs flex items-center justify-center active:scale-95"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-[10px] font-black rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Quick Buy CTA Header */}
            <button
              onClick={() => scrollToSection('shop')}
              className="hidden lg:inline-flex items-center px-4 py-2 rounded-full font-bold text-xs bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all cursor-pointer shadow-sm active:scale-95"
            >
              GET KAFF'S • FROM ₹195
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full border border-neutral-200 dark:border-white/15 text-neutral-700 dark:text-neutral-300"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 px-6 py-6 bg-white dark:bg-[#11141C] border-b border-neutral-200 dark:border-white/10 space-y-4 shadow-xl">
            <div className="flex flex-col space-y-3 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              <button
                onClick={() => scrollToSection('situations')}
                className="text-left py-2 border-b border-neutral-100 dark:border-white/5"
              >
                When to Use (Real Life Scenarios)
              </button>
              <button
                onClick={() => scrollToSection('shop')}
                className="text-left py-2 border-b border-neutral-100 dark:border-white/5 flex items-center justify-between"
              >
                <span>Shop Early Black Friday</span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">15% OFF</span>
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="text-left py-2 border-b border-neutral-100 dark:border-white/5 flex items-center justify-between"
              >
                <span>Verified Customer Reviews</span>
                <span className="text-amber-500 font-bold">★ 4.9 (21)</span>
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="text-left py-2 border-b border-neutral-100 dark:border-white/5"
              >
                How It Works (Dissolves in 30s)
              </button>
              <button
                onClick={() => scrollToSection('specifications')}
                className="text-left py-2 border-b border-neutral-100 dark:border-white/5"
              >
                Formula & Nutrition Facts
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-left py-2"
              >
                Frequently Asked Questions
              </button>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-neutral-100 dark:border-white/10">
              <span className="text-xs text-neutral-500">Theme</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setTheme('light')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
                    theme === 'light'
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                      : 'bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" /> Light
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
                    theme === 'dark'
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                      : 'bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" /> Dark
                </button>
                <button
                  onClick={() => setTheme('system')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
                    theme === 'system'
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                      : 'bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" /> Auto
                </button>
              </div>
            </div>

            <button
              onClick={() => scrollToSection('shop')}
              className="w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 transition-all text-center"
            >
              CLAIM EARLY BLACK FRIDAY • FROM ₹195
            </button>
          </div>
        )}

      </header>
    </div>
  );
}
