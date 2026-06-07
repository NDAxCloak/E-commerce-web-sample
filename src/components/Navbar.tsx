/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, Menu, X, Instagram } from 'lucide-react';
import { ProductCategory } from '../types';
import { useCurrency } from '../context/CurrencyContext';

interface NavbarProps {
  activeTab: 'home' | 'about' | ProductCategory;
  setActiveTab: (tab: 'home' | 'about' | ProductCategory) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  cartTotal,
  onOpenCart,
  mobileMenuOpen,
  setMobileMenuOpen
}: NavbarProps) {
  const { currency, setCurrency, formatPrice } = useCurrency();
  
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'saree', label: 'Saree' },
    { id: 'jewelry', label: 'Jewelry' },
    { id: 'accessories', label: 'Accessories' }
  ] as const;

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Heritage Announcement Banner */}
      <div className="bg-[#050505] text-[#e5e5e5] text-[10px] tracking-[0.2em] uppercase py-2 px-4 transition-colors duration-300 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-center md:text-left">
          <p className="w-full text-center md:w-auto md:text-left font-sans font-light">
            ✨ complimentary handcrafted silk jewelry roll on all orders above {formatPrice(150)}
          </p>
          <div className="hidden md:flex items-center gap-4 text-[9px]">
            <a 
              href="https://www.instagram.com/the.pallu.stories?igsh=MWx1czY4Z2h3cWU2Mw==" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-1 hover:text-luxury-gold transition-colors duration-200"
            >
              <Instagram size={11} /> @the.pallu.stories
            </a>
            <span className="text-[#333333]">|</span>
            <span>Heirloom Quality Since 2018</span>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <nav id="main-nav" className="bg-[#0c0c0c]/90 backdrop-blur-md border-b border-white/10 shadow-lg py-5 px-4 sm:px-6 md:px-8 transition-colors duration-350">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Mobile Menu Toggle Button */}
          <button 
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white hover:text-luxury-gold p-1 transition-colors duration-250 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10 font-sans font-medium text-xs tracking-widest uppercase">
            {navItems.map((item) => (
              <button
                id={`nav-item-${item.id}`}
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`relative py-2 px-1 cursor-pointer transition-all duration-300 hover:text-luxury-gold text-left`}
              >
                <span className={activeTab === item.id ? 'text-luxury-gold font-semibold font-serif italic tracking-wider' : 'text-[#e5e5e5]/85'}>
                  {item.label}
                </span>
                
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-luxury-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Centered Brand Luxury Mark */}
          <div className="flex flex-col items-center">
            <button 
              id="brand-logo-btn"
              onClick={() => setActiveTab('home')}
              className="group text-center focus:outline-none cursor-pointer"
            >
              <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium tracking-[0.15em] italic text-[#d4af37] opacity-95 group-hover:text-amber-200 group-hover:scale-[1.02] transition-all duration-300">
                The Pallu Stories
              </h1>
              <p className="font-sans text-[8px] sm:text-[9px] tracking-[0.45em] uppercase text-luxury-gold mt-1 lg:mt-1.5 font-light group-hover:text-white transition-colors duration-300">
                heritage couture
              </p>
            </button>
          </div>

          {/* Top Cart Checker & Bag Action */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Elegant Currency Selector Toggle */}
            <div className="flex items-center bg-white/5 border border-white/10 p-0.5 text-[9px] select-none font-mono tracking-normal">
              <button 
                id="currency-toggle-inr"
                onClick={() => setCurrency('INR')}
                className={`px-1.5 sm:px-2 py-1 transition-all uppercase cursor-pointer text-center text-[9px] ${currency === 'INR' ? 'bg-[#d4af37] text-black font-semibold' : 'text-white/70 hover:text-white'}`}
                title="Switch items to Indian Rupees (₹)"
              >
                ₹ INR
              </button>
              <button 
                id="currency-toggle-usd"
                onClick={() => setCurrency('USD')}
                className={`px-1.5 sm:px-2 py-1 transition-all uppercase cursor-pointer text-center text-[9px] ${currency === 'USD' ? 'bg-[#d4af37] text-black font-semibold' : 'text-white/70 hover:text-white'}`}
                title="Switch items to US Dollars ($)"
              >
                $ USD
              </button>
            </div>

            <div className="hidden sm:flex flex-col items-end text-[10px] tracking-wider font-mono mr-1">
              <span className="text-white/60 font-sans uppercase text-[8px] tracking-widest">Your Basket</span>
              <span className="text-luxury-gold font-medium">{formatPrice(cartTotal)}</span>
            </div>

            <button
              id="cart-trigger-btn"
              onClick={onOpenCart}
              className="relative p-2.5 sm:p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-luxury-gold hover:text-black transition-all duration-300 ease-out flex items-center justify-center cursor-pointer group shadow-xs sm:shadow-none"
              aria-label="View Shopping Basket"
            >
              <ShoppingBag size={15} className="group-hover:scale-110 transition-transform duration-300" />
              
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={cartCount}
                  className="absolute -top-1 -right-1.5 w-4 sm:w-5 h-4 sm:h-5 bg-luxury-gold text-black text-[9px] font-mono font-bold rounded-full flex items-center justify-center border border-black shadow-md"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Overlay menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25 }}
          className="md:hidden absolute top-full left-0 right-0 bg-[#0c0c0c]/98 backdrop-blur-lg border-b border-white/10 p-6 flex flex-col gap-5 z-40 shadow-xl"
        >
          <div className="flex flex-col gap-4 font-sans text-xs tracking-widest uppercase font-medium">
            {navItems.map((item) => (
              <button
                id={`mobile-nav-${item.id}`}
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 border-l-2 transition-all duration-200 cursor-pointer text-left ${
                  activeTab === item.id 
                    ? 'border-luxury-gold text-luxury-gold font-semibold bg-white/5' 
                    : 'border-transparent text-white/90 hover:border-luxury-gold/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3 font-sans text-[10px] tracking-wide text-white/60 text-left">
            <a 
              href="https://www.instagram.com/the.pallu.stories?igsh=MWx1czY4Z2h3cWU2Mw==" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-2 hover:text-luxury-gold"
            >
              <Instagram size={13} /> Active Instagram Lookbook
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
