/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Heart, MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { INSTAGRAM_LOOKBOOK, PRODUCTS } from '../data';
import { InstagramPost, Product } from '../types';
import { useCurrency } from '../context/CurrencyContext';

interface LookbookProps {
  onSelectProduct: (product: Product) => void;
}

export default function Lookbook({ onSelectProduct }: LookbookProps) {
  const { formatPrice } = useCurrency();
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  // Find related product for shop-the-look action
  const getRelatedProduct = (productId?: string) => {
    if (!productId) return null;
    return PRODUCTS.find(p => p.id === productId) || null;
  };

  return (
    <section id="lookbook-section" className="py-16 sm:py-24 bg-[#0a0a0a] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Instagram Header Cues */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-12 h-12 rounded-full border border-white/10 bg-[#121212] flex items-center justify-center text-luxury-gold p-1 shadow-xs mb-4">
            <Instagram size={22} className="text-luxury-gold" />
          </div>
          <span className="text-xs font-mono tracking-[0.25em] text-luxury-gold uppercase font-semibold">Social Lookbook Curation</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-light text-white mt-1 tracking-wide">
            Turn Pallu Stories Into Reality
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#a3a3a3] mt-3 font-light max-w-xl leading-relaxed">
            Directly shop hand-styled inspirations from our active Instagram layout <a href="https://www.instagram.com/the.pallu.stories?igsh=MWx1czY4Z2h3cWU2Mw==" target="_blank" referrerPolicy="no-referrer" className="text-luxury-gold font-medium underline inline-flex items-center gap-0.5 hover:text-white">@the.pallu.stories</a>
          </p>
        </div>

        {/* Lookbook Feed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {INSTAGRAM_LOOKBOOK.map((post) => {
            const related = getRelatedProduct(post.relatedProductId);
            
            return (
              <motion.div
                id={`lookbook-post-${post.id}`}
                key={post.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="bg-[#121212] border border-white/10 p-3 shadow-xs hover:shadow-xl transition-shadow cursor-pointer flex flex-col justify-between"
                onClick={() => setSelectedPost(post)}
              >
                {/* Image Section */}
                <div className="relative aspect-square overflow-hidden bg-[#181818] group">
                  <img
                    src={post.imageUrl}
                    alt="Instagram style heritage collection drape coordinate"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Hover Social Stats Panel */}
                  <div className="absolute inset-0 bg-[#0c0c0c]/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-mono text-xs">
                    <span className="flex items-center gap-1.5"><Heart size={16} className="fill-white" /> {post.likes}</span>
                    <span className="flex items-center gap-1.5"><MessageCircle size={16} className="fill-white" /> Shop Look</span>
                  </div>
                </div>

                {/* Brief Social Caption Snippet with Shop Tag */}
                <div className="mt-4 text-left space-y-3">
                  <p className="font-sans text-[11px] text-[#e5e5e5] line-clamp-2 leading-relaxed">
                    <strong className="text-luxury-gold">the.pallu.stories</strong> {post.caption}
                  </p>

                  {related && (
                    <div 
                      className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-luxury-gold uppercase tracking-widest pt-3 border-t border-white/5 w-full"
                    >
                      <ShoppingBag size={10} /> Styled with: <span className="text-white italic capitalize font-serif text-[10px] truncate">{related.name}</span>
                    </div>
                  )}
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Detail Overlay modal representing individual Post View */}
      <AnimatePresence>
        {selectedPost && (() => {
          const related = getRelatedProduct(selectedPost.relatedProductId);
          
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dim Backdrop wrapper */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPost(null)}
                className="fixed inset-0 bg-black"
              />

              {/* Instagram Card Wrapper */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="bg-[#121212] border border-white/10 w-full max-w-4xl max-h-[85vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 shadow-2xl z-10"
              >
                {/* Left side: Pure Social Photo */}
                <div className="col-span-1 md:col-span-6 aspect-square md:h-full bg-[#181818] border-b md:border-b-0 md:border-r border-white/10">
                  <img
                    src={selectedPost.imageUrl}
                    alt="Active selected Lookbook story zoom"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right side: Social dialogue, caption and item pairing link */}
                <div className="col-span-1 md:col-span-6 p-6 sm:p-8 flex flex-col justify-between text-left">
                  
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#181818] p-0.5 border border-luxury-gold flex items-center justify-center">
                          <Instagram size={14} className="text-luxury-gold" />
                        </div>
                        <div>
                          <h4 className="font-sans font-semibold text-xs text-white tracking-wider">the.pallu.stories</h4>
                          <span className="text-[9px] font-mono text-luxury-gold uppercase tracking-widest font-semibold">Active Studio Feed</span>
                        </div>
                      </div>

                      <button
                        id="close-lookbook-modal-btn"
                        onClick={() => setSelectedPost(null)}
                        className="text-white/40 hover:text-white p-1 hover:bg-white/5 cursor-pointer transition-colors"
                        aria-label="Close Lookbook Social Dialog"
                      >
                        ✕
                      </button>
                    </div>

                    {/* Social Post Caption */}
                    <div className="space-y-3 font-sans text-xs sm:text-sm text-white/90 leading-relaxed font-light">
                      <p>
                        <span className="font-semibold text-luxury-gold mr-1.5">the.pallu.stories</span> 
                        {selectedPost.caption}
                      </p>
                      <div className="flex items-center gap-4 text-xs font-mono text-white/45 pt-2">
                        <span className="flex items-center gap-1"><Heart size={14} className="fill-rose-500 text-rose-500" /> {selectedPost.likes} Loves</span>
                        <span>•</span>
                        <span>Official Story Curation</span>
                      </div>
                    </div>
                  </div>

                  {/* Shop the look trigger panel */}
                  {related && (
                    <div className="mt-8 p-4 bg-[#0a0a0a] border border-white/10 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={related.image}
                          alt={related.name}
                          className="w-12 h-16 object-cover border border-white/10 bg-[#121212]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-0.5">
                          <span className="text-[8px] tracking-widest uppercase font-mono text-luxury-gold font-bold">Featured Handloom</span>
                          <h5 className="font-serif text-xs font-medium text-white leading-snug line-clamp-1">{related.name}</h5>
                          <span className="font-mono text-xs font-semibold block text-[#d4af37]">{formatPrice(related.price)}</span>
                        </div>
                      </div>

                      <button
                        id={`lookbook-shop-now-${related.id}`}
                        onClick={() => {
                          onSelectProduct(related);
                          setSelectedPost(null);
                        }}
                        className="bg-luxury-gold text-black hover:bg-white text-[10px] font-sans font-bold tracking-widest uppercase py-3.5 px-5 flex items-center justify-center gap-1.5 transition-colors duration-200 cursor-pointer shadow-xs rounded-none"
                      >
                        Acquire Piece <ArrowRight size={12} />
                      </button>
                    </div>
                  )}

                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

    </section>
  );
}
