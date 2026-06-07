/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';
import { BRAND_STORY } from '../data';

export default function About() {
  return (
    <section id="about-section" className="py-16 sm:py-24 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">Our Origin Story</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-white leading-tight">
            {BRAND_STORY.title}
          </h2>
          <p className="font-sans italic text-sm text-white/70 mt-4 leading-relaxed font-light">
            "{BRAND_STORY.tagline}"
          </p>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Section 1: Weavers & Metalsmiths Philosophy (Symmetric Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 lg:mb-32">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-3/4 md:aspect-square bg-[#121212] overflow-hidden border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=800&q=80" 
              alt="Hands of a traditional weaver working on a Katan Silk loom" 
              className="w-full h-full object-cover grayscale-25 hover:scale-105 transition-transform duration-700 hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 bg-[#181818]/90 backdrop-blur-xs p-4 text-[10px] tracking-widest uppercase font-mono text-white border border-white/10">
              PHULIA LOOMS, BENGAL DISTRICT • ESTD. 2018
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-left"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-luxury-gold" />
              <span className="text-[10px] tracking-widest uppercase font-semibold text-luxury-gold">The Weaving Legacy</span>
            </div>
            
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-light leading-snug">
              Hand-curated narratives of local heritage.
            </h3>
            
            <p className="font-sans text-sm text-white/70 font-light leading-relaxed">
              {BRAND_STORY.aboutBrief}
            </p>

            <blockquote className="border-l-2 border-luxury-gold pl-4 italic text-sm text-white/80 font-serif my-4">
              "We weavers represent threads. Our ancestors didn't just sell cloth; they gifted a fragment of their focus and blessings to the wearer."
            </blockquote>

            <p className="font-sans text-xs sm:text-sm text-white/70 font-light leading-relaxed">
              {BRAND_STORY.artisanPhilosophy}
            </p>
          </motion.div>

        </div>

        {/* Section 2: Minimalist Physical Curation (Asphalt Clay & Brass Fittings) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 md:order-2 text-left"
          >
            <div className="flex items-center gap-2">
              <Heart size={14} className="text-luxury-gold" />
              <span className="text-[10px] tracking-widest uppercase font-semibold text-luxury-gold">Physical Studio Vibe</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-white font-light leading-snug">
              Bespoke Boutique Interiors
            </h3>

            <p className="font-sans text-sm text-white/70 font-light leading-relaxed">
              {BRAND_STORY.interiorBrief}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 font-mono text-[10px] text-white/70 uppercase tracking-widest">
              <div className="space-y-1">
                <span className="text-luxury-gold text-xs block">01 / CLAY PLASTER</span>
                <p className="font-sans tracking-tight text-white/60 capitalize">Earth shades to connect to agricultural origins.</p>
              </div>
              <div className="space-y-1">
                <span className="text-luxury-gold text-xs block">02 / UNTREATED BRASS</span>
                <p className="font-sans tracking-tight text-white/60 capitalize">Aging beautifully with human touch and weather.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-3/4 md:aspect-square bg-[#121212] overflow-hidden md:order-1 border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80" 
              alt="Artisanal display styling with dry flora and woven textures" 
              className="w-full h-full object-cover grayscale-20 hover:scale-105 transition-transform duration-700 hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 right-4 bg-[#181818] border border-white/10 text-white p-4 text-[10px] tracking-widest uppercase font-mono">
              CURATED INTERIOR VIBE
            </div>
          </motion.div>

        </div>

        {/* Quick Help Accordion or FAQ style to verify high standards */}
        <div className="mt-28 p-8 sm:p-12 bg-[#121212] border border-white/10 text-left">
          <div className="max-w-3xl mx-auto space-y-8">
            <h4 className="font-serif text-xl sm:text-2xl text-white font-light tracking-wide text-center">
              The Curation Assurances
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-light leading-relaxed text-white/80">
              <div className="space-y-2">
                <div className="font-semibold text-luxury-gold uppercase tracking-wider">Uncompromised Saree Quality</div>
                <p>We test every thread bundle. Silk threads are certified under Silk Mark of India, while our Linens are single-source high fiber flax weaves.</p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-luxury-gold uppercase tracking-wider">Jewelry Integrity</div>
                <p>All gold-plated Kundan is built on a robust, tarnish-resistant base, never nickel. Hand-polished by specialists in Jaipur.</p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-luxury-gold uppercase tracking-wider">Circular Support</div>
                <p>80% of our revenue goes directly to coordinate the artisan network, facilitating health funds and loom repairs for remote clusters.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
