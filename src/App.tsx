/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  MapPin, 
  PhoneCall, 
  Mail, 
  Instagram, 
  Star, 
  X, 
  ArrowRight, 
  Compass, 
  Lock, 
  ShoppingBag,
  SlidersHorizontal,
  RefreshCw,
  Gift,
  HelpCircle
} from 'lucide-react';

import { Product, CartItem, ProductCategory } from './types';
import { PRODUCTS, CLIENT_REVIEWS, BRAND_STORY } from './data';

// Import components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import Lookbook from './components/Lookbook';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | ProductCategory>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [activeSubCategory, setActiveSubCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutParams, setCheckoutParams] = useState({ discount: 0, gift: false });

  // 1. Synchronize checkout cart states with local storage
  useEffect(() => {
    const cached = localStorage.getItem('the_pallu_stories_cart');
    if (cached) {
      try {
        setCart(JSON.parse(cached));
      } catch (e) {
        console.error("Cart hydration failed:", e);
      }
    }
  }, []);

  const saveCartToCache = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('the_pallu_stories_cart', JSON.stringify(newCart));
  };

  // 2. Action triggers
  const handleAddToCart = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      const updated = cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      saveCartToCache(updated);
    } else {
      const updated = [...cart, { product, quantity: 1 }];
      saveCartToCache(updated);
    }
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    const updated = cart.map(item => 
      item.product.id === productId 
        ? { ...item, quantity }
        : item
    );
    saveCartToCache(updated);
  };

  const handleRemoveItem = (productId: string) => {
    const updated = cart.filter(item => item.product.id !== productId);
    saveCartToCache(updated);
  };

  const handleCheckoutTrigger = (discountRate: number, giftOption: boolean) => {
    setCheckoutParams({ discount: discountRate, gift: giftOption });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSubmitted = () => {
    saveCartToCache([]);
  };

  // Handle direct product selection links
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  // Switch navigation tabs and scroll appropriately
  const handleExploreTab = (tab: ProductCategory | 'about') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate cart counts
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartValue = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  const discountMultiplier = 1 - (checkoutParams.discount / 100);
  const finalBillTotal = (totalCartValue * discountMultiplier) + (checkoutParams.gift ? 5.00 : 0.00);

  // Subcategory taxonomic filters depend on active catalog category
  const getSubcategoriesForCategory = (cat: ProductCategory) => {
    const subcats = new Set<string>();
    PRODUCTS.filter(p => p.category === cat).forEach(p => subcats.add(p.subCategory));
    return ['all', ...Array.from(subcats)];
  };

  // Reset secondary filters when tab switches
  useEffect(() => {
    setActiveSubCategory('all');
    setSearchQuery('');
  }, [activeTab]);

  // Filtering list logic
  const getFilteredProducts = () => {
    let list = PRODUCTS;
    
    // Category filter
    if (activeTab === 'saree' || activeTab === 'jewelry' || activeTab === 'accessories') {
      list = list.filter(p => p.category === activeTab);
    } else {
      // Home display defaults to showing bestsellers or select items
      list = list.filter(p => p.bestseller);
    }

    // Subcategory filter
    if (activeSubCategory !== 'all') {
      list = list.filter(p => p.subCategory === activeSubCategory);
    }

    // Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.subCategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.heritage.toLowerCase().includes(q)
      );
    }

    // Sort order
    if (sortBy === 'price-low') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="min-h-screen bg-luxury-beige flex flex-col justify-between selection:bg-luxury-sand selection:text-luxury-gold-dark">
      
      {/* 1. Header Navigation elements */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        cartTotal={totalCartValue}
        onOpenCart={() => setIsCartOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* 2. Page Content renders */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* HOME VIEW LAYOUT */}
          {activeTab === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Luxury Slideshow */}
              <Hero onExplore={handleExploreTab} />

              {/* Editorial Introductory note & Architectural Interior reference */}
              <section className="py-20 bg-[#0c0c0c] border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-12 xl:col-span-7 space-y-6 text-left">
                      <div className="flex items-center gap-2 text-luxury-gold">
                        <Sparkles size={14} />
                        <span className="text-[10px] tracking-widest font-sans uppercase font-bold text-luxury-gold">Concept & Interior and Quality focus</span>
                      </div>
                      <h2 className="font-serif text-3xl sm:text-4xl text-white font-light leading-snug">
                        Where physical architectural stillness frames meticulous craftsmanship.
                      </h2>
                      <p className="font-sans text-xs sm:text-sm text-[#a3a3a3] leading-relaxed font-light">
                        {BRAND_STORY.aboutBrief}
                      </p>
                      <p className="font-sans text-xs sm:text-sm text-[#a3a3a3] leading-relaxed font-light">
                        {BRAND_STORY.interiorBrief}
                      </p>
                      <button
                        id="home-about-link-btn"
                        onClick={() => handleExploreTab('about')}
                        className="inline-flex items-center gap-2 group text-xs font-semibold text-luxury-gold tracking-widest uppercase py-1 border-b border-luxury-gold/30 hover:border-luxury-gold transition-all cursor-pointer mt-4"
                      >
                        Read the Studio Blueprint <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                      </button>
                    </div>

                    <div className="lg:col-span-12 xl:col-span-5 relative aspect-square bg-[#121212] overflow-hidden border border-white/10 p-3 shadow-xs">
                      <div className="border border-white/10 w-full h-full relative overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
                          alt="Delicate kundan neckpiece on natural stone pedestal"
                          className="w-full h-full object-cover grayscale-15 hover:scale-105 transition-transform duration-700 hover:grayscale-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-3 right-3 bg-[#181818]/95 px-3 py-1.5 font-mono text-[8px] tracking-widest uppercase text-luxury-gold">
                          ANTIQUE METALS • JOHARI CURATION
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Curated Bestselling/Featured Catalog Block */}
              <section className="py-20 bg-[#080808] border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
                  <div className="space-y-3">
                    <span className="text-xs tracking-[0.3em] font-sans text-luxury-gold block uppercase font-semibold">The Seasonal Highlight</span>
                    <h3 className="font-serif text-2xl sm:text-4xl text-white font-light tracking-wide">
                      The Heritage Curation
                    </h3>
                    <div className="w-10 h-[1px] bg-luxury-gold mx-auto mt-4" />
                  </div>

                  {/* Bestselling items list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        onAddToCart={handleAddToCart}
                        onViewDetails={handleSelectProduct}
                      />
                    ))}
                  </div>

                  <div className="pt-6">
                    <button
                      id="view-all-sarees-trigger"
                      onClick={() => handleExploreTab('saree')}
                      className="bg-luxury-gold text-black hover:bg-white px-10 py-4 font-sans text-xs tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer shadow-md rounded-none font-semibold"
                    >
                      Enter Saree Showroom
                    </button>
                  </div>
                </div>
              </section>

              {/* Instagram Lookbook Integration Section */}
              <Lookbook onSelectProduct={handleSelectProduct} />

              {/* Client Loving Reviews (To show the authentic patron feedback) */}
              <section className="py-20 bg-[#0c0c0c] border-b border-white/5">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
                  <div className="space-y-2">
                    <span className="text-xs font-mono tracking-[0.25em] text-luxury-gold uppercase font-bold">Patron Correspondence</span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">Letters from our Wardrobes</h3>
                    <p className="font-sans text-xs text-white/45 font-light max-w-sm mx-auto">Real experiences written by lovers of handlooms across the globe.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {CLIENT_REVIEWS.map((rev) => (
                      <div key={rev.id} className="border border-white/10 p-6 sm:p-8 bg-[#121212] flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="flex gap-0.5" title="5 out of 5 stars">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} size={11} className="fill-luxury-gold text-luxury-gold" />
                            ))}
                          </div>
                          <p className="font-serif text-xs italic text-white/85 leading-relaxed font-light">
                            "{rev.comment}"
                          </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/5 font-sans text-[10px] tracking-widest text-[#a3a3a3] uppercase flex justify-between">
                          <span>{rev.userName}</span>
                          <span className="font-mono text-[9px]">{rev.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* ABOUT SENSORY SCREEN */}
          {activeTab === 'about' && (
            <motion.div
              key="about-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <About />
            </motion.div>
          )}

          {/* PRODUCT CATEGORY DRAPES & ACCESSORIES VIEW */}
          {(activeTab === 'saree' || activeTab === 'jewelry' || activeTab === 'accessories') && (
            <motion.div
              key="catalog-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
            >
              
              {/* Category Page Title */}
              <div className="text-left space-y-4">
                <span className="text-xs font-mono tracking-[0.35em] text-luxury-gold uppercase font-semibold">Bespoke Curation</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-light text-white capitalize tracking-wide">
                  The {activeTab} Showroom
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#a3a3a3] leading-relaxed font-light max-w-xl">
                  {activeTab === 'saree' && 'Traditional Katan Silks, intricate Banarasis, and soft unbleached Linens. Each drape is hand-signed by our weavers.'}
                  {activeTab === 'jewelry' && 'Handcrafted yellow Kundan necklace settings, antique silver temple jhumkas, and intricate Victorian-inspired bracelets.'}
                  {activeTab === 'accessories' && 'Delicate embroidered purses (potlis), premium recycled pure brass hair comb combs, and luxurious Srinagar wool Pashminas.'}
                </p>
                <div className="h-[1px] bg-white/10 w-full pt-2" />
              </div>

              {/* Filters toolbar widget */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 bg-[#121212] border border-white/10 p-4 shadow-2xs text-left">
                
                {/* Search Text field */}
                <div className="relative flex-1 max-w-md">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-white/40">
                    <Search size={14} />
                  </span>
                  <input
                    id="catalog-search-input"
                    type="text"
                    placeholder={`Search within our ${activeTab} vault...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#0c0c0c] border border-white/10 pl-9 pr-4 py-2 text-xs font-sans text-white focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                  />
                  {searchQuery !== '' && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-white/45 hover:text-white"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                {/* Subcategory Pill buttons row & sorting */}
                <div className="flex flex-wrap items-center gap-4">
                  
                  {/* Subcategory tags */}
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] uppercase tracking-widest text-white/50 font-sans mr-1">Weave type:</span>
                    {getSubcategoriesForCategory(activeTab).map((slug) => (
                      <button
                        id={`pills-filter-${slug}`}
                        key={slug}
                        onClick={() => setActiveSubCategory(slug)}
                        className={`px-3 py-1.5 font-sans text-[10px] tracking-widest uppercase transition-colors cursor-pointer rounded-none border ${
                          activeSubCategory === slug 
                            ? 'bg-luxury-gold text-black border-luxury-gold font-bold' 
                            : 'bg-white/5 text-[#e5e5e5] border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {slug}
                      </button>
                    ))}
                  </div>

                  {/* Pricing sort dropdown */}
                  <div className="flex items-center gap-2 border-l border-white/10 pl-4">
                    <SlidersHorizontal size={12} className="text-luxury-gold" />
                    <select
                      id="catalog-sort-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="bg-[#121212] border border-white/5 text-[10px] tracking-widest font-sans uppercase text-white py-1 cursor-pointer focus:outline-none focus:ring-0"
                    >
                      <option value="featured">Featured Stories</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Patrons Rated</option>
                    </select>
                  </div>

                </div>

              </div>

              {/* Grid Catalog Display */}
              {filteredProducts.length === 0 ? (
                <div className="py-24 text-center space-y-4 border border-white/10 bg-[#121212] p-6 justify-center flex flex-col">
                  <HelpCircle size={32} className="text-luxury-gold mx-auto animate-bounce" />
                  <h4 className="font-serif text-base text-white">No handloom artifacts match your search</h4>
                  <p className="font-sans text-xs text-white/45 max-w-sm mx-auto">
                    Try adjusting your filters, clearing your search query, or checking back soon as our weavers active work on new loom runs!
                  </p>
                  <button
                    id="clear-all-filters-btn"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveSubCategory('all');
                      setSortBy('featured');
                    }}
                    className="bg-luxury-gold text-black hover:bg-white px-6 py-2.5 text-[10px] font-sans tracking-widest uppercase min-w-[140px] mx-auto cursor-pointer font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  <AnimatePresence>
                    {filteredProducts.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        onAddToCart={handleAddToCart}
                        onViewDetails={handleSelectProduct}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 3. Footer Section */}
      <footer id="footer" className="bg-[#050505] text-[#e5e5e5] pt-16 pb-8 border-t border-white/10 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1 Brand Statement */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-[#d4af37] italic">The Pallu Stories</h4>
            <p className="font-sans text-xs text-white/60 leading-relaxed font-light">
              An online shrine dedicated to supporting historic Indian looms, pristine gold craftsmanship, and sustainable luxury curated for world citizens.
            </p>
            <div className="flex gap-4 pt-2">
              <a 
                href="https://www.instagram.com/the.pallu.stories?igsh=MWx1czY4Z2h3cWU2Mw==" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:bg-luxury-gold hover:text-black flex items-center justify-center text-white transition-colors duration-250 cursor-pointer"
                title="Follow us on Instagram for live drape styling"
              >
                <Instagram size={14} />
              </a>
            </div>
          </div>

          {/* Col 2 Quick showroom pointers */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="font-sans font-semibold text-[10px] tracking-widest text-luxury-gold uppercase">Explore Showrooms</h5>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li>
                <button onClick={() => handleExploreTab('saree')} className="hover:text-luxury-gold cursor-pointer text-left">Heritage Sarees Catalog</button>
              </li>
              <li>
                <button onClick={() => handleExploreTab('jewelry')} className="hover:text-luxury-gold cursor-pointer text-left">Artisan Custom Jewelry</button>
              </li>
              <li>
                <button onClick={() => handleExploreTab('accessories')} className="hover:text-luxury-gold cursor-pointer text-left">Curated Lifestyle Accessories</button>
              </li>
              <li>
                <button onClick={() => handleExploreTab('about')} className="hover:text-luxury-gold cursor-pointer text-left">Our Studio Philosophy</button>
              </li>
            </ul>
          </div>

          {/* Col 3 Care & Integrity */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="font-sans font-semibold text-[10px] tracking-widest text-luxury-gold uppercase">The Guard Book</h5>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li>Authenticity Card</li>
              <li>Silk Mark Weaving Codes</li>
              <li>Jaipur Metal Testing</li>
              <li>Muslin Wrapping Guideline</li>
            </ul>
          </div>

          {/* Col 4 Studio Address and coordinates */}
          <div className="md:col-span-3 space-y-3 text-xs text-white/70 font-light">
            <h5 className="font-sans font-semibold text-[10px] tracking-widest text-luxury-gold uppercase">Showroom Coordinates</h5>
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin size={13} className="text-luxury-gold mt-0.5 flex-shrink-0" />
              <span>G-14, Ground Floor, Central Arch, Behind Johari Clock, Jaipura, IN</span>
            </p>
            <p className="flex items-center gap-2.5">
              <PhoneCall size={12} className="text-luxury-gold flex-shrink-0" />
              <span>+91 98402 38100</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail size={12} className="text-luxury-gold flex-shrink-0" />
              <span>patronguard@thepallustories.com</span>
            </p>
          </div>

        </div>

        {/* Minimal Signature bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 pt-6 border-t border-white/5 text-center md:flex md:justify-between items-center text-[10px] text-white/40">
          <p>© 2026 The Pallu Stories Studio. Weaved with pure love. All Rights Safeguarded.</p>
          <p className="mt-2 md:mt-0 font-mono flex items-center gap-1"><Lock size={10} /> Certified Artisan Support Network Connected</p>
        </div>
      </footer>

      {/* 4. Sliding Drawer Shopping basket */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckoutTrigger}
      />

      {/* 5. Checkout step modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        totalAmount={finalBillTotal}
        onSuccessClearCart={handleOrderSubmitted}
      />

      {/* 6. Extensive Product Detailed Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
