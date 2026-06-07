/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

export type CurrencyType = 'USD' | 'INR';

interface CurrencyContextProps {
  currency: CurrencyType;
  setCurrency: (currency: CurrencyType) => void;
  exchangeRate: number; // 1 USD = 83 INR
  formatPrice: (usdPrice: number) => string;
  convertPrice: (usdPrice: number) => number;
}

const CurrencyContext = createContext<CurrencyContextProps | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyType>('INR'); // Default to INR based on traditional indian boutique context, or let the user toggle

  useEffect(() => {
    const cached = localStorage.getItem('the_pallu_stories_currency');
    if (cached === 'USD' || cached === 'INR') {
      setCurrencyState(cached);
    }
  }, []);

  const setCurrency = (cur: CurrencyType) => {
    setCurrencyState(cur);
    localStorage.setItem('the_pallu_stories_currency', cur);
  };

  const exchangeRate = 83;

  const convertPrice = (usdPrice: number): number => {
    if (currency === 'USD') return usdPrice;
    return usdPrice * exchangeRate;
  };

  const formatPrice = (usdPrice: number): string => {
    const converted = convertPrice(usdPrice);
    if (currency === 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(converted);
    } else {
      // Clean Indian numbering system formatting
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(converted);
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, exchangeRate, formatPrice, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextProps => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
