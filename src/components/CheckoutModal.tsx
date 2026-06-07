/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Truck, CreditCard, Sparkles, Check, Gift } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  onSuccessClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  totalAmount,
  onSuccessClearCart
}: CheckoutModalProps) {
  const { formatPrice } = useCurrency();
  const [step, setStep] = useState(1);
  const [loadingStep, setLoadingStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    packaging: 'muslin',
    payMethod: 'card',
    cardNumber: '',
    cardExp: '',
    cardCvv: '',
    upiId: ''
  });

  const [loadingMessages] = useState([
    "Curating handloomed items from collection shelves...",
    "Arranging sensory jasmine blossom petals with love...",
    "Sealing premium wooden label with golden wax...",
    "Aura stories successfully wrapped & registered!"
  ]);

  useEffect(() => {
    if (step === 3) {
      setLoadingStep(0);
      const timer0 = setTimeout(() => setLoadingStep(1), 1200);
      const timer1 = setTimeout(() => setLoadingStep(2), 2400);
      const timer2 = setTimeout(() => setLoadingStep(3), 3600);
      const timer3 = setTimeout(() => {
        setStep(4);
        onSuccessClearCart();
      }, 4800);

      return () => {
        clearTimeout(timer0);
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [step]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const code = "TCPS-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            onClick={step !== 3 ? onClose : undefined}
            className="fixed inset-0 bg-black"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-[#121212] w-full max-w-lg border border-white/10 shadow-2xl z-10 p-6 sm:p-8 flex flex-col max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            {step !== 3 && (
              <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
                <div className="text-left">
                  <h3 className="font-serif text-lg text-white font-medium tracking-wide">Premium Heritage Dispatch</h3>
                  <span className="text-[9px] font-mono text-luxury-gold uppercase tracking-widest font-semibold">Step {step} of 2</span>
                </div>
                {step !== 4 && (
                  <button
                    id="close-checkout-modal"
                    onClick={onClose}
                    className="p-1 hover:bg-white/5 text-white/60 hover:text-white transition-colors cursor-pointer rounded-full"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            )}

            {/* Steps Rendering */}
            {step === 1 && (
              <form onSubmit={handleNextStep} className="space-y-4 text-left">
                <div className="text-luxury-gold font-serif text-sm flex items-center gap-1.5 border-b border-white/10 pb-1 mb-2">
                  <Truck size={14} /> <span>Where shall we dispatch your Story?</span>
                </div>

                <div className="space-y-3 font-sans">
                  <div>
                    <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sanjana Sen"
                      className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Email</label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="sanjana@domain.com"
                        className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Phone</label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Street Address</label>
                    <input
                      required
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Apartment, Street name"
                      className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Town / City</label>
                      <input
                        required
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Kolkata / Mumbai"
                        className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Postal Code</label>
                      <input
                        required
                        type="text"
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        placeholder="700029"
                        className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                    </div>
                  </div>

                  {/* Packaging Custom select */}
                  <div className="pt-2 border-t border-white/10">
                    <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1.5">Dispatch Casing Theme</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className={`border p-3.5 flex flex-col text-left cursor-pointer transition-all ${
                        formData.packaging === 'muslin' ? 'border-luxury-gold bg-luxury-gold/5' : 'border-white/10 bg-[#161616] hover:border-luxury-gold/50'
                      }`}>
                        <div className="flex items-center gap-1 text-[11px] font-semibold text-white">
                          <Check size={11} className={formData.packaging === 'muslin' ? 'text-luxury-gold font-bold' : 'text-zinc-600'} />
                          Traditional Muslin Tie
                        </div>
                        <span className="text-[9px] text-[#a3a3a3] leading-normal font-light mt-1">Soft organic unbleached muslin wrap tied with jute strings. (Free)</span>
                        <input
                          type="radio"
                          name="packaging"
                          value="muslin"
                          checked={formData.packaging === 'muslin'}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                      </label>

                      <label className={`border p-3.5 flex flex-col text-left cursor-pointer transition-all ${
                        formData.packaging === 'wood' ? 'border-luxury-gold bg-luxury-gold/5' : 'border-white/10 bg-[#161616] hover:border-luxury-gold/50'
                      }`}>
                        <div className="flex items-center gap-1 text-[11px] font-semibold text-white">
                          <Gift size={11} className={formData.packaging === 'wood' ? 'text-luxury-gold font-bold' : 'text-zinc-600'} />
                          Artisan Wooden Vault
                        </div>
                        <span className="text-[9px] text-[#a3a3a3] leading-normal font-light mt-1">Reclaimed solid pine chest with brass locking hooks. (+{formatPrice(5)})</span>
                        <input
                          type="radio"
                          name="packaging"
                          value="wood"
                          checked={formData.packaging === 'wood'}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Dispatch Button */}
                <button
                  id="checkout-step-1-btn"
                  type="submit"
                  className="w-full bg-[#d4af37] text-black font-semibold hover:bg-white tracking-widest font-sans font-bold text-[11px] uppercase py-3.5 mt-6 transition-all duration-300 cursor-pointer text-center"
                >
                  Continue To Packaging Vault Billing
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleNextStep} className="space-y-4 text-left">
                <div className="text-luxury-gold font-serif text-sm flex items-center gap-1.5 border-b border-white/10 pb-1 mb-2">
                  <CreditCard size={14} /> <span>Secure Adornment Remittance</span>
                </div>

                {/* Method selector toggle */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    id="pay-method-card"
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, payMethod: 'card' }))}
                    className={`py-2 px-3 text-[10px] font-sans tracking-wider uppercase border transition-colors cursor-pointer ${
                      formData.payMethod === 'card' ? 'border-luxury-gold bg-luxury-gold text-black font-bold' : 'border-white/10 text-white bg-[#1a1a1a] hover:bg-white/5'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    id="pay-method-upi"
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, payMethod: 'upi' }))}
                    className={`py-2 px-3 text-[10px] font-sans tracking-wider uppercase border transition-colors cursor-pointer ${
                      formData.payMethod === 'upi' ? 'border-luxury-gold bg-luxury-gold text-black font-bold' : 'border-white/10 text-white bg-[#1a1a1a] hover:bg-white/5'
                    }`}
                  >
                    BHIM UPI Curation
                  </button>
                </div>

                <div className="space-y-3 font-sans">
                  {formData.payMethod === 'card' ? (
                    <div className="space-y-3">
                      <div>
                        <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Card Number</label>
                        <input
                          required
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="4111 2222 3333 4444"
                          maxLength={19}
                          className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">Expiry Date</label>
                          <input
                            required
                            type="text"
                            name="cardExp"
                            placeholder="MM / YY"
                            value={formData.cardExp}
                            onChange={handleInputChange}
                            maxLength={5}
                            className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                          />
                        </div>
                        <div>
                          <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">CVV Security</label>
                          <input
                            required
                            type="password"
                            name="cardCvv"
                            placeholder="•••"
                            value={formData.cardCvv}
                            onChange={handleInputChange}
                            maxLength={3}
                            className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="font-sans text-[10px] tracking-widest uppercase text-white/60 block mb-1">UPI Address (VPA)</label>
                      <input
                        required
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        placeholder="e.g. user@paytm"
                        className="w-full bg-[#0c0c0c] text-white border border-white/10 p-2.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                      <p className="text-[9px] text-indigo-300 font-light mt-1">BHIM UPI lets you pay on any Indian UPI apps seamlessly.</p>
                    </div>
                  )}

                  <div className="p-3.5 bg-[#0d0d0d] border border-white/5 mt-4">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-white/70">Secure Vault Charge Total</span>
                      <strong className="text-luxury-gold font-bold text-sm">{formatPrice(totalAmount)}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    id="checkout-step-2-back"
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 border border-white/10 text-white hover:bg-white/5 text-[10px] font-sans tracking-widest uppercase py-3.5 mt-4 transition-colors duration-250 cursor-pointer"
                  >
                    Back to Form
                  </button>

                  <button
                    id="checkout-step-2-pay"
                    type="submit"
                    className="flex-[2] bg-[#d4af37] text-black font-bold hover:bg-white text-[10px] font-sans tracking-widest uppercase py-3.5 mt-4 transition-all duration-250 cursor-pointer shadow-md text-center"
                  >
                    Drape & Acquire Order
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Immersive Packaging Animation */}
            {step === 3 && (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                
                {/* Floating elements animation */}
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-2 border-[#2c2c2c] border-t-2 border-t-[#d4af37] animate-spin" />
                  <div className="absolute inset-2 bg-[#181818] rounded-full flex items-center justify-center">
                    <Sparkles size={18} className="text-luxury-gold animate-pulse" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-lg text-white font-medium">Wrapping Your Loomwork...</h4>
                  <p className="font-sans text-xs text-white/65 tracking-wider uppercase font-light max-w-xs h-10 flex items-center justify-center transition-all duration-300">
                    {loadingMessages[loadingStep]}
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Success confirmation screen */}
            {step === 4 && (
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-6">
                
                <div className="w-14 h-14 bg-[#1b5e20] text-emerald-200 border border-emerald-500/20 rounded-full flex items-center justify-center shadow-md">
                  <Check size={26} />
                </div>

                <div className="space-y-2 max-w-sm">
                  <span className="text-[9px] tracking-[0.2em] font-mono uppercase text-[#d4af37] font-bold">Aura Dispatch Confirmed</span>
                  
                  <h4 className="font-serif text-2xl text-white font-light leading-snug">
                     Drape story registered beautifully!
                  </h4>
                  
                  <p className="font-sans text-xs text-[#a3a3a3] leading-relaxed font-light mt-3">
                    Thank you {formData.name || 'valued patron'}. We have sent a package tracking card to <strong>{formData.email || 'your inbox'}</strong>. Your genuine items represent weeks of love, waiting to grace your wardrobe.
                  </p>
                </div>

                {/* Packaging note */}
                <div className="p-4 bg-[#0b0b0b] border border-white/10 rounded-none w-full text-left space-y-1">
                  <div className="text-[10px] font-sans font-semibold tracking-wider text-white uppercase block">Dispatch Summary</div>
                  <div className="flex justify-between font-mono text-[10px] text-white/70">
                    <span>Authentic Dispatch ID</span>
                    <strong className="text-luxury-gold font-semibold">{code}</strong>
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-white/70">
                    <span>Premium Casing choice</span>
                    <strong className="capitalize">{formData.packaging === 'muslin' ? 'Organic Muslin Tie' : 'Artisan Wooden Chest'}</strong>
                  </div>
                </div>

                <button
                  id="success-dismiss-checkout"
                  onClick={onClose}
                  className="w-full bg-[#d4af37] text-black font-bold hover:bg-white text-[10px] font-sans tracking-widest uppercase py-4 transition-colors duration-250 cursor-pointer shadow-xs rounded-none"
                >
                  Return To Showroom Catalog
                </button>

              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
