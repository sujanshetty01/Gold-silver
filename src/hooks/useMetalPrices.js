import { useState, useEffect, useCallback } from 'react';

// Conversion constants
const OUNCE_TO_GRAM = 31.1034768;

// Tax Constants for India (as of Feb 2026)
// Duty (6%) + GST (3%) = Approx 9.2% markup over International Spot
const INDIA_TAX_MULTIPLIER = 1.092; 

// Realistic Mock Data (Base Spot Prices)
const MOCK_BASE = {
  gold: 2150.50, // USD
  silver: 24.50, // USD
  usdToInr: 85.50 // Estimated INR rate
};

export const useMetalPrices = (apiKey) => {
  const [prices, setPrices] = useState({ 
    gold: { price: 0, change: 0, high: 0, low: 0, rates: { k24: 0, k22: 0, k18: 0 } }, 
    silver: { price: 0, change: 0, high: 0, low: 0, rates: { kg: 0, g10: 0 } } 
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingMock, setUsingMock] = useState(!apiKey);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Helper to calculate Indian Retail Rates from Spot Price (per Ounce)
  // Adds Import Duty & GST to match local market rates
  const calculateIndianRates = (pricePerOunce) => {
    // 1. Convert Ounce to 10 Grams (Pure Spot)
    const pricePer10gSpot = (pricePerOunce / OUNCE_TO_GRAM) * 10;
    
    // 2. Add Taxes for "Market Price"
    const marketPrice10g = pricePer10gSpot * INDIA_TAX_MULTIPLIER;

    return {
      k24: marketPrice10g,              // 24k (99.9%)
      k22: marketPrice10g * 0.9167,     // 22k (91.67%)
      k18: marketPrice10g * 0.7500,     // 18k (75.00%)
      
      // Silver calculation (Per Kg)
      silverKg: (pricePerOunce / OUNCE_TO_GRAM) * 1000 * INDIA_TAX_MULTIPLIER,
      silver10g: (pricePerOunce / OUNCE_TO_GRAM) * 10 * INDIA_TAX_MULTIPLIER
    };
  };

  const fetchPrices = useCallback(async () => {
    setLoading(true);
    setError(null);

    // --- MOCK DATA FLOW ---
    if (!apiKey) {
      setTimeout(() => {
        const randomVar = () => (Math.random() - 0.5) * 0.05;
        
        // Simulate Spot Prices in INR
        const mockGoldSpotInr = MOCK_BASE.gold * MOCK_BASE.usdToInr * (1 + randomVar());
        const mockSilverSpotInr = MOCK_BASE.silver * MOCK_BASE.usdToInr * (1 + randomVar());

        const goldRates = calculateIndianRates(mockGoldSpotInr);
        const silverRates = calculateIndianRates(mockSilverSpotInr);

        setPrices({
          gold: { 
            price: mockGoldSpotInr, 
            change: 0.85 + randomVar(), 
            rates: { k24: goldRates.k24, k22: goldRates.k22, k18: goldRates.k18 }
          },
          silver: { 
            price: mockSilverSpotInr, 
            change: -0.32 + randomVar(), 
            rates: { kg: silverRates.silverKg, g10: silverRates.silver10g }
          }
        });
        setUsingMock(true);
        setLastUpdated(new Date());
        setLoading(false);
      }, 800);
      return;
    }

    // --- LIVE API FLOW (GoldAPI.io) ---
    try {
      setUsingMock(false);
      const headers = { 'x-access-token': apiKey, 'Content-Type': 'application/json' };
      
      // Fetch Spot Price in INR
      const [goldRes, silverRes] = await Promise.all([
        fetch('https://www.goldapi.io/api/XAU/INR', { headers }),
        fetch('https://www.goldapi.io/api/XAG/INR', { headers }) // Silver
      ]);

      if (!goldRes.ok || !silverRes.ok) {
        throw new Error('API Error: Check Key or Quota');
      }

      const goldData = await goldRes.json();
      const silverData = await silverRes.json();

      const goldRates = calculateIndianRates(goldData.price);
      const silverRates = calculateIndianRates(silverData.price);

      setPrices({
        gold: {
          price: goldData.price,
          change: goldData.ch,
          high: goldData.high_price,
          low: goldData.low_price,
          rates: { k24: goldRates.k24, k22: goldRates.k22, k18: goldRates.k18 }
        },
        silver: {
          price: silverData.price,
          change: silverData.ch,
          high: silverData.high_price,
          low: silverData.low_price,
          rates: { kg: silverRates.silverKg, g10: silverRates.silver10g }
        }
      });
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
      setError(err.message);
      setUsingMock(true); // Fallback
    } finally {
      setLoading(false);
    }
  }, [apiKey]);

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);
    return () => clearInterval(interval);
  }, [fetchPrices]);

  return { prices, loading, error, usingMock, lastUpdated, refetch: fetchPrices };
};
