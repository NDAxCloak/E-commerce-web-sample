/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingBag, Gift, Check, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import { useCurrency } from '../context/CurrencyContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (discountRate: number, giftOption: boolean) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartDrawerProps) {
  const { formatPrice } = useCurrency();
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState('');
  const [couponError, setCouponError] = useState('');
  const [giftWrapping, setGiftWrapping] = useState(false);

  const applyPromo = () => {
    setCouponError('');
    if (couponCode.toUpperCase() === 'HEIRLOOM15') {
       setDiscountPercent(15);
       setCouponApplied('HEIRLOOM15');
       setCouponError('');
    } else if (couponCode.trim() === '') {
       setCouponError('Please input a code.');
    } else {
       setCouponError('Invalid promo. Try code: HEIRLOOM15');
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  };

  const subtotal = calculateSubtotal();
  const discountAmount = (subtotal * discountPercent) / 100;
  const giftCharge = giftWrapping ? 5.00 : 0.00;
  const finalTotal = subtotal - discountAmount + giftCharge;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          
          {/* Dim Backdrop trigger */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85"
          />

          {/* Sliding Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="w-screen max-w-md bg-[#121212] border-l border-white/10 shadow-2xl flex flex-col h-full"
            >
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#181818]">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={15} className="text-luxury-gold" />
                  <h3 className="font-serif text-lg text-white font-medium tracking-wide">Looking Basket</h3>
                </div>
                
                <button
                  id="close-cart-drawer-btn"
                  onClick={onClose}
                  className="p-1 text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer"
                  aria-label="Close Shopping Basket Layout"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Body - Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#121212]">
                
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white/45 mb-2">
                      <ShoppingBag size={18} />
                    </div>
                    <h4 className="font-serif text-base text-white tracking-wide">Your basket is empty</h4>
                    <p className="font-sans text-xs text-white/45 max-w-xs leading-relaxed font-light">
                      Explore our handloom sarees and handcrafted adornments to start your Pallu Story.
                    </p>
                    <button
                      id="cart-drawer-shop-all"
                      onClick={onClose}
                      className="bg-[#d4af37] text-black font-bold hover:bg-white text-xs font-sans tracking-widest uppercase py-3 px-6 transition-all duration-300 shadow-sm cursor-pointer"
                    >
                      Browse Heritage Catalog
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {cartItems.map((item) => (
                      <motion.div
                        layout
                        id={`cart-item-row-${item.product.id}`}
                        key={item.product.id}
                        className="flex items-start gap-4 pb-4 border-b border-white/5"
                      >
                        {/* Thumbnail */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-14 h-18 object-cover border border-white/10 bg-[#161616]"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Metadata */}
                        <div className="flex-1 text-left min-w-0">
                          <span className="text-[8px] font-mono tracking-widest uppercase text-luxury-gold block leading-none mb-1 font-semibold">
                            {item.product.subCategory}
                          </span>
                          <h4 className="font-serif text-xs font-medium text-white truncate pr-2">
                            {item.product.name}
                          </h4>
                          <span className="text-xs font-mono font-medium text-luxury-gold block mt-1.5 font-semibold">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>

                          {/* Quantities editor */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-white/10 bg-[#0c0c0c]">
                              <button
                                id={`cart-minus-${item.product.id}`}
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="p-1 text-white/70 hover:text-luxury-gold transition-colors cursor-pointer"
                                aria-label="Decrease Quantity"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="px-2.5 font-mono text-[11px] text-white font-semibold">{item.quantity}</span>
                              <button
                                id={`cart-plus-${item.product.id}`}
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="p-1 text-white/70 hover:text-luxury-gold transition-colors cursor-pointer"
                                aria-label="Increase Quantity"
                              >
                                <Plus size={10} />
                              </button>
                            </div>

                            <button
                              id={`cart-remove-${item.product.id}`}
                              onClick={() => onRemoveItem(item.product.id)}
                              className="font-sans text-[9px] text-[#a3a3a3] hover:text-red-400 font-light tracking-widest uppercase transition-colors"
                            >
                              Dismiss Piece
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer Calculations (Only show if cart has elements) */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-[#181818] space-y-5">
                  
                  {/* Jasmine Blossom Petals Option (The Pallu Stories sensory focus) */}
                  <div className="flex items-center justify-between p-3.5 bg-[#121212] border border-white/10">
                    <div className="flex items-start gap-2.5 text-left">
                      <Gift size={16} className="text-luxury-gold mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-sans font-semibold text-[10px] tracking-wider uppercase text-white block">Sensory Heritage Pack</span>
                        <p className="font-sans text-[9px] text-white/45 leading-relaxed font-light">
                          Sprinkle handcrafted jasmine blossom petals & premium wood-veneer box gifting style.
                        </p>
                      </div>
                    </div>
                    <input
                      id="gift-wrapping-toggle"
                      type="checkbox"
                      checked={giftWrapping}
                      onChange={(e) => setGiftWrapping(e.target.checked)}
                      className="accent-luxury-gold cursor-pointer ml-3 w-4 h-4 text-luxury-gold"
                      aria-label="Add Sensory Heritage Packaging"
                    />
                  </div>

                  {/* Coupon Promo Field */}
                  <div className="space-y-1.5 text-left">
                    <label className="font-sans text-[9px] tracking-widest uppercase text-white/60 block">Have an Heirloom Vault Coupon?</label>
                    <div className="flex gap-2">
                      <input
                        id="coupon-input"
                        type="text"
                        placeholder="e.g. HEIRLOOM15"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 bg-[#0c0c0c] text-white border border-white/10 px-3 py-2 font-mono text-xs focus:ring-1 focus:ring-luxury-gold focus:outline-none"
                      />
                      <button
                        id="apply-coupon-btn"
                        onClick={applyPromo}
                        className="bg-[#262626] border border-white/10 text-[#e5e5e5] hover:bg-luxury-gold hover:text-black text-[10px] font-sans font-medium tracking-widest uppercase px-4 cursor-pointer transition-colors"
                      >
                        Apply
                      </button>
                    </div>

                    {couponApplied && (
                      <p className="font-mono text-[9px] text-[#4db6ac] flex items-center gap-1 text-left">
                        <Check size={11} /> Promo HEIRLOOM15 (15% off) successfully enabled!
                      </p>
                    )}

                    {couponError && (
                      <p className="font-sans text-[9px] text-red-400 capitalize">
                        {couponError}
                      </p>
                    )}
                  </div>

                  {/* Calculations breakdown */}
                  <div className="space-y-2 border-t border-white/5 pt-3 text-xs">
                    <div className="flex justify-between font-sans text-white/70">
                      <span>Heritage Subtotal</span>
                      <span className="font-mono text-white">{formatPrice(subtotal)}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between font-mono text-[#4db6ac]">
                        <span>Vault Discount (15%)</span>
                        <span>-{formatPrice(discountAmount)}</span>
                      </div>
                    )}

                    {giftWrapping && (
                      <div className="flex justify-between font-sans text-white/70">
                        <span>Sensory Jasmine Wood Box</span>
                        <span className="font-mono text-white">{formatPrice(giftCharge)}</span>
                      </div>
                    )}

                    <div className="flex justify-between font-serif text-sm font-semibold border-t border-white/10 pt-2 text-white">
                      <span>Total Dispatch Value</span>
                      <span className="font-mono text-luxury-gold font-bold text-base">{formatPrice(finalTotal)}</span>
                    </div>
                  </div>

                  {/* Checkout dispatcher */}
                  <button
                    id="checkout-trigger-btn"
                    onClick={() => onCheckout(discountPercent, giftWrapping)}
                    className="w-full bg-[#d4af37] text-black hover:bg-white py-4 font-sans font-bold text-xs tracking-[0.15em] uppercase flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer rounded-none hover:-translate-y-0.5"
                  >
                    Proceed with Dispatch <ArrowRight size={13} />
                  </button>

                  <p className="font-sans text-[8px] text-white/40 tracking-wider text-center">
                    💳 Payments processed under absolute luxury encryption standards
                  </p>

                </div>
              )}

            </motion.div>
          </div>

        </div>
      )}
    </AnimatePresence>
  );
}
