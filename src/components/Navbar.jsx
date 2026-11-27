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
    const handleScroll = () => setScrolled(window.scrollY > 16);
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
    if (theme === 'system') setTheme('light');
    else if (theme === 'light') setTheme('dark');
    else setTheme('system');
  };

  const themeLabel =
    theme === 'system' ? 'Auto' : effectiveTheme === 'dark' ? 'Dark' : 'Light';

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Slim Announcement Bar */}
      <div className="bg-[#0A121C] text-slate-200 dark:bg-[#05080D] py-1.5 px-4 text-center border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#4AD0EE]" />
          <span className="font-semibold text-white">Early Black Friday Sale: 15% OFF</span>
          <span className="hidden sm:inline text-slate-400">
            — Pack of 5 at ₹195 • Pack of 10 at ₹339 • Free Pan-India Delivery
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 dark:bg-[#080D14]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 py-3 shadow-sm'
            : 'bg-[#F7F9FB]/85 dark:bg-[#080D14]/85 backdrop-blur-md border-b border-slate-200/50 dark:border-white/[0.06] py-3.5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Logo from Shared Logo Set */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center cursor-pointer active:scale-95 transition-transform shrink-0"
            aria-label="KAFF'S Energy Home"
          >
            <img
              src="/brand/logo-light.png"
              alt="KAFF'S Energy"
              className="h-5 sm:h-6 w-auto object-contain block dark:hidden"
            />
            <img
              src="/brand/logo-dark.png"
              alt="KAFF'S Energy"
              className="h-5 sm:h-6 w-auto object-contain hidden dark:block"
            />
          </button>

          {/* Desktop Navigation — Clean & Simple */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <button
              onClick={() => scrollToSection('situations')}
              className="hover:text-[#0A121C] dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              Why Strips
            </button>
            <button
              onClick={() => scrollToSection('shop')}
              className="hover:text-[#0A121C] dark:hover:text-white transition-colors cursor-pointer py-1 flex items-center gap-1.5"
            >
              <span>Shop</span>
              <span className="px-1.5 py-0.5 rounded bg-[#4AD0EE]/15 text-[#0C8BA8] dark:text-[#4AD0EE] text-[10px] font-bold">
                15% OFF
              </span>
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="hover:text-[#0A121C] dark:hover:text-white transition-colors cursor-pointer py-1 flex items-center gap-1"
            >
              <span>Reviews</span>
              <span className="text-amber-500 font-bold">★ 4.9</span>
            </button>
            <button
              onClick={() => scrollToSection('specifications')}
              className="hover:text-[#0A121C] dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              Ingredients
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="hover:text-[#0A121C] dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              FAQ
            </button>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Theme Mode Toggle (Auto / Light / Dark) */}
            <button
              onClick={cycleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/25 transition-all cursor-pointer text-[11px] font-semibold"
              title={`Theme: ${theme} (Click to switch System / Light / Dark)`}
              aria-label="Toggle color theme"
            >
              {theme === 'system' ? (
                <Monitor className="w-3.5 h-3.5 text-[#0EA5C6] dark:text-[#4AD0EE]" />
              ) : effectiveTheme === 'dark' ? (
                <Moon className="w-3.5 h-3.5 text-[#4AD0EE]" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-500" />
              )}
              <span className="hidden sm:inline">{themeLabel}</span>
            </button>

            {/* Cart Bag */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-white/[0.06] text-[#0A121C] dark:text-white hover:border-slate-300 dark:hover:border-white/25 transition-all cursor-pointer flex items-center justify-center active:scale-95"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#0EA5C6] dark:bg-[#4AD0EE] text-white dark:text-[#0A121C] text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-sm">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Primary Order Button */}
            <button
              onClick={() => scrollToSection('shop')}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full font-bold text-xs bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2] transition-all cursor-pointer active:scale-95 shadow-xs"
            >
              Order Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-white/[0.06] text-[#0A121C] dark:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 mx-4 rounded-2xl p-5 bg-white dark:bg-[#0F1722] border border-slate-200 dark:border-white/10 shadow-xl space-y-4">
            <div className="flex flex-col divide-y divide-slate-100 dark:divide-white/5 text-sm font-semibold text-[#0A121C] dark:text-slate-100">
              <button onClick={() => scrollToSection('situations')} className="text-left py-2.5">
                Why Strips
              </button>
              <button
                onClick={() => scrollToSection('shop')}
                className="text-left py-2.5 flex items-center justify-between"
              >
                <span>Shop Packs</span>
                <span className="text-xs text-[#0C8BA8] dark:text-[#4AD0EE] font-bold">15% OFF</span>
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="text-left py-2.5 flex items-center justify-between"
              >
                <span>Customer Reviews</span>
                <span className="text-amber-500 font-bold">★ 4.9</span>
              </button>
              <button onClick={() => scrollToSection('specifications')} className="text-left py-2.5">
                Ingredients & Packaging
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-left py-2.5">
                FAQ
              </button>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-white/10">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Appearance</span>
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/[0.06] p-1 rounded-full">
                {['system', 'light', 'dark'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setTheme(mode)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize transition-all ${
                      theme === mode
                        ? 'bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C]'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {mode === 'system' ? 'Auto' : mode}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => scrollToSection('shop')}
              className="w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C]"
            >
              Order Now — From ₹195
            </button>
          </div>
        )}
      </header>
    </div>
  );
}
