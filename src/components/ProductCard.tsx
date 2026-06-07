/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, Star, HelpCircle, Eye } from 'lucide-react';
import { Product } from '../types';
import { useCurrency } from '../context/CurrencyContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  key?: string | number;
}

export default function ProductCard({
  product,
  onAddToCart,
  onViewDetails
}: ProductCardProps) {
  const { formatPrice } = useCurrency();
  
  const ratingStars = Array.from({ length: 5 }, (_, i) => (
    <Star 
      key={i} 
      size={10} 
      className={`${i < Math.floor(product.rating) ? 'fill-luxury-gold text-luxury-gold' : 'text-gray-300'}`} 
    />
  ));

  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col bg-[#121212] border border-white/10 overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300"
    >
      {/* Visual Image container */}
      <div className="relative aspect-3/4 overflow-hidden bg-[#181818]">
        
        {/* Absolute product badges */}
        {product.bestseller && (
          <span className="absolute top-3 left-3 bg-[#d4af37] text-black font-sans text-[8px] tracking-[0.15em] uppercase py-1 px-2.5 z-10 font-bold border border-white/10">
            Bestseller
          </span>
        )}
        
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-black/90 text-[#a3a3a3] font-sans text-[8px] tracking-widest uppercase py-1 px-2.5 z-10 border border-white/10">
            Slow Loomed (sold out)
          </span>
        )}

        {/* Hero image with hover zoom */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-black/75 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
          
          <button
            id={`btn-view-details-${product.id}`}
            onClick={() => onViewDetails(product)}
            className="w-full bg-white/15 text-white hover:bg-luxury-gold hover:text-black hover:border-transparent border border-white/10 py-2.5 font-sans font-medium text-[10px] tracking-widest uppercase flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-sm"
          >
            <Eye size={12} /> Explore Heritage Detail
          </button>

          {product.inStock ? (
            <button
              id={`btn-add-cart-${product.id}`}
              onClick={() => onAddToCart(product)}
              className="w-full bg-[#d4af37] text-black hover:bg-white font-sans font-bold text-[10px] tracking-widest uppercase flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-sm"
            >
              <ShoppingBag size={11} /> Quick Add To Basket
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-[#181818] text-white/30 py-2.5 font-sans font-light text-[10px] tracking-widest uppercase flex items-center justify-center z-10 border border-white/5"
            >
              Looming in progress
            </button>
          )}

        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between text-left">
        <div>
          <div className="flex justify-between items-start gap-1 mb-1.5 text-[9px] tracking-widest uppercase text-luxury-gold font-mono font-semibold">
            <span>{product.subCategory}</span>
            <div className="flex items-center gap-0.5" title={`${product.rating} stars`}>
              {ratingStars}
              <span className="text-[8px] text-white/50 ml-1">({product.reviewsCount})</span>
            </div>
          </div>

          <h4 className="font-serif text-sm text-white font-medium tracking-wide leading-snug line-clamp-2 hover:text-[#d4af37] transition-colors duration-200">
            <button onClick={() => onViewDetails(product)} className="text-left cursor-pointer">
              {product.name}
            </button>
          </h4>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="font-mono text-xs sm:text-sm font-semibold text-[#d4af37]">
            {formatPrice(product.price)}
          </span>
          <span className="font-sans text-[8px] tracking-widest text-white/50 uppercase">
            {product.category}
          </span>
        </div>
      </div>

    </motion.div>
  );
}
