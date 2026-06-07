/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { X, ShoppingBag, Star, Compass, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import { useCurrency } from '../context/CurrencyContext';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart
}: ProductDetailModalProps) {
  const { formatPrice } = useCurrency();
  const [activeImage, setActiveImage] = useState(product.image);

  const ratingStars = Array.from({ length: 5 }, (_, i) => (
    <Star 
      key={i} 
      size={12} 
      className={`${i < Math.floor(product.rating) ? 'fill-luxury-gold text-luxury-gold' : 'text-zinc-700'}`} 
    />
  ));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Dim Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black"
      />

      {/* Modal Content Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative bg-[#121212] w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:grid md:grid-cols-12 border border-white/10 shadow-2xl z-10"
      >
        {/* Close Button Trigger */}
        <button
          id="close-detail-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-[#1c1c1c]/90 backdrop-blur-xs text-white border border-white/10 hover:bg-luxury-gold hover:text-black transition-all duration-200 z-10 cursor-pointer shadow-md"
          aria-label="Close Product Gallery Detail View"
        >
          <X size={16} />
        </button>

        {/* 1. Gallery Section (Left 5 Columns on Desktop) */}
        <div className="md:col-span-5 p-6 bg-[#0a0a0a] flex flex-col justify-start gap-4">
          <div className="aspect-3/4 overflow-hidden relative border border-white/10 bg-[#141414] shadow-xs">
            <motion.img
              key={activeImage}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Thumbnails grid */}
          <div className="flex gap-2 pb-2 overflow-x-auto justify-start">
            {product.gallery.map((thumb, idx) => (
              <button
                id={`thumb-btn-${idx}`}
                key={idx}
                onClick={() => setActiveImage(thumb)}
                className={`relative w-16 h-20 flex-shrink-0 border transition-all duration-200 cursor-pointer ${
                  activeImage === thumb ? 'border-luxury-gold ring-1 ring-luxury-gold scale-95' : 'border-white/10 hover:border-luxury-gold/60'
                }`}
              >
                <img 
                  src={thumb} 
                  alt={`${product.name} alternate view ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* 2. Text & Narrative Section (Right 7 Columns on Desktop) */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between text-left">
          
          <div className="space-y-6">
            
            {/* Subelement headers */}
            <div className="space-y-2">
              <span className="text-[10px] tracking-[0.25em] font-serif block uppercase text-luxury-gold font-semibold">
                {product.category} &gt; {product.subCategory}
              </span>
              
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium leading-tight">
                {product.name}
              </h3>

              <div className="flex items-center gap-2 pt-1 border-b border-white/10 pb-4 font-mono">
                <span className="text-xl font-bold font-mono text-white">
                  {formatPrice(product.price)}
                </span>
                <span className="text-white/20">|</span>
                <div className="flex items-center gap-0.5">
                  {ratingStars}
                  <span className="text-[10px] text-white/50 ml-1">({product.rating} / 5.0 rating from {product.reviewsCount} buyers)</span>
                </div>
              </div>
            </div>

            {/* General Description */}
            <div className="space-y-4 font-sans text-xs sm:text-sm text-white/80 font-light leading-relaxed">
              <p>{product.description}</p>
              
              {/* Bullets details */}
              <div className="p-4 bg-[#0d0d0d] border border-white/10 rounded-xs">
                <h5 className="font-sans font-semibold text-[10px] tracking-widest text-luxury-gold uppercase mb-2">Specifications & Care</h5>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-white/70">
                  {product.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Behind the Weave / Heritage Details (Highlighting quality & interior brand values) */}
            <div className="border-t border-white/10 pt-5 space-y-2.5">
              <div className="flex items-center gap-2 text-luxury-gold font-serif">
                <Compass size={14} />
                <h5 className="font-serif text-sm tracking-wide text-luxury-gold">Heritage & Artisan Backstory</h5>
              </div>
              <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed font-light italic bg-[#161616] p-3 border-l-2 border-luxury-gold">
                {product.heritage}
              </p>
            </div>

          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-4 items-center">
            
            {product.inStock ? (
              <button
                id="btn-modal-add-to-cart"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex-1 min-w-[180px] bg-[#d4af37] text-black hover:bg-white text-xs font-sans font-semibold tracking-widest uppercase py-4 flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer shadow-md rounded-none"
              >
                <ShoppingBag size={14} /> Add This Antique Story To Basket
              </button>
            ) : (
              <button
                disabled
                className="flex-1 min-w-[180px] bg-[#181818] text-white/30 text-xs font-sans font-medium tracking-widest uppercase py-4 flex items-center justify-center cursor-not-allowed border border-white/5"
              >
                Slow Looming in Progress (Sold Out)
              </button>
            )}

            <div className="flex items-center gap-4 text-[10px] tracking-widest text-[#a3a3a3] uppercase font-mono py-1">
              <span className="flex items-center gap-1"><RefreshCw size={11} className="text-luxury-gold" /> Clean Dry Wash Only</span>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
