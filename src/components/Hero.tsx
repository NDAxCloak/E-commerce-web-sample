/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { ProductCategory } from '../types';

interface HeroProps {
  onExplore: (category: ProductCategory | 'about') => void;
}

const HERO_SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=1600&q=90",
    title: "Hand-curated Stories in Every Thread",
    subtitle: "WEAVES & COUTURE",
    category: "saree" as const,
    description: "Pure Mulberry Katan and airy hand-spun Linens woven by traditional families over weeks of concentrated loomwork."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1600&q=90",
    title: "Royal Adornments of Royal Courts",
    subtitle: "EXQUISITE JEWELRY",
    category: "jewelry" as const,
    description: "Jaipur Kundan settings, untreated gemstone droplets, and pearl lining designed to be elegant heirlooms."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1600&q=90",
    title: "The Ultimate Finish to Heritage",
    subtitle: "PREMIUM ACCESSORIES",
    category: "accessories" as const,
    description: "Hand-embroidered Lucknowi Zardosi potli purses, pure copper hair charms, and premium Pashmina wraps."
  }
];

export default function Hero({ onExplore }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero-section" className="relative h-[90vh] sm:h-[85vh] lg:h-[92vh] w-full overflow-hidden bg-[#0c0c0c]">
      
      {/* Dynamic Background Slideshow with zoom transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.4, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_SLIDES[currentSlide].image})` }}
        />
      </AnimatePresence>

      {/* Radial luxurious soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/45 to-transparent" />

      {/* Glass-styled floating details card */}
      <div className="absolute inset-0 flex items-center justify-start px-4 sm:px-12 md:px-20 lg:px-32">
        <div className="max-w-xl text-left text-[#e5e5e5]">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-luxury-gold" />
            <h2 className="font-sans font-semibold tracking-[0.4em] text-[10px] sm:text-xs text-luxury-gold uppercase">
              {HERO_SLIDES[currentSlide].subtitle}
            </h2>
            <Sparkles size={11} className="text-luxury-gold animate-pulse" />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
              className="space-y-4 sm:space-y-5"
            >
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.05em] leading-[1.15] text-white">
                {HERO_SLIDES[currentSlide].title}
              </h3>
              
              <p className="font-sans text-xs sm:text-sm text-white/85 font-light leading-relaxed tracking-wider max-w-lg">
                {HERO_SLIDES[currentSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Action Callouts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap gap-4 mt-8 sm:mt-10"
          >
            <button
              id={`hero-action-explore-${HERO_SLIDES[currentSlide].category}`}
              onClick={() => onExplore(HERO_SLIDES[currentSlide].category)}
              className="bg-[#d4af37] text-black hover:bg-white hover:text-black px-6 sm:px-8 py-3.5 rounded-none font-sans font-bold text-xs tracking-widest uppercase flex items-center gap-2.5 transition-all duration-300 shadow-lg cursor-pointer hover:translate-x-1"
            >
              Shop Collection <ArrowRight size={13} />
            </button>
            <button
              id="hero-action-about"
              onClick={() => onExplore('about')}
              className="border border-white/20 text-white hover:border-luxury-gold hover:text-luxury-gold px-6 sm:px-8 py-3.5 rounded-none font-sans font-light text-xs tracking-widest uppercase transition-all duration-300 backdrop-blur-xs cursor-pointer"
            >
              Our Story
            </button>
          </motion.div>

        </div>
      </div>

      {/* Decorative Slide Navigation Dots */}
      <div className="absolute bottom-10 right-4 sm:right-12 flex items-center gap-3 z-10">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            id={`hero-dot-${idx}`}
            key={slide.id}
            onClick={() => setCurrentSlide(idx)}
            className="flex flex-col items-center group cursor-pointer"
            aria-label={`Slide to catalog item index ${idx}`}
          >
            <span className={`h-1.5 transition-all duration-300 rounded-full ${
              currentSlide === idx ? 'w-8 bg-luxury-gold' : 'w-2 bg-white/30 group-hover:bg-luxury-gold/70'
            }`} />
          </button>
        ))}
      </div>

      {/* Atmospheric Interior Trust Badges along the lower margin */}
      <div className="absolute bottom-0 left-0 right-0 py-3 bg-black/45 backdrop-blur-xs hidden lg:block text-[#a3a3a3]">
        <div className="max-w-7xl mx-auto flex justify-around text-[10px] tracking-widest uppercase font-sans font-light">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-luxury-gold" /> 100% Genuine Handloom Certified
          </div>
          <div>•</div>
          <div className="flex items-center gap-2">
            <Sparkles size={13} className="text-luxury-gold" /> Traditional Royal Curation
          </div>
          <div>•</div>
          <div>Support Local Artisans & Weavers directly</div>
        </div>
      </div>

    </section>
  );
}
