"use client"
import React, { useState, useEffect } from 'react';
export default function CurrencyConverter() {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('PKR');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rates, setRates] = useState({});
  const [lastUpdated, setLastUpdated] = useState('');

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'PKR', name: 'Pakistani Rupee', symbol: '₨' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' },
    { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
    { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
    { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM' },
    { code: 'THB', name: 'Thai Baht', symbol: '฿' },
  ];

  useEffect(() => {
    fetchExchangeRates();
  }, []);

  useEffect(() => {
    if (Object.keys(rates).length > 0) {
      convertCurrency();
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  const fetchExchangeRates = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await response.json();
      setRates(data.rates);
      setLastUpdated(new Date().toLocaleString());
    } catch (error) {
      console.error('Error fetching rates:', error);
      // Fallback rates
      setRates({
        USD: 1,
        PKR: 278.50,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 149.50,
        CNY: 7.24,
        INR: 83.20,
        AED: 3.67,
        SAR: 3.75,
        CAD: 1.36,
        AUD: 1.53,
        CHF: 0.88,
        SGD: 1.34,
        MYR: 4.72,
        THB: 35.80,
      });
      setLastUpdated(new Date().toLocaleString());
    }
    setLoading(false);
  };

  const convertCurrency = () => {
    if (!amount || isNaN(amount)) {
      setResult(null);
      return;
    }

    const amountInUSD = parseFloat(amount) / rates[fromCurrency];
    const convertedAmount = amountInUSD * rates[toCurrency];
    setResult(convertedAmount.toFixed(2));
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getSymbol = (code) => {
    return currencies.find(c => c.code === code)?.symbol || code;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <svg className="text-yellow-400" width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                <text x="12" y="16" textAnchor="middle" fontSize="12" fill="currentColor">$</text>
              </svg>
              <h1 className="text-3xl font-bold text-white">Currency Converter</h1>
            </div>
            <p className="text-white/70 text-sm">Real-time exchange rates</p>
          </div>

          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-white/90 text-sm font-medium mb-2">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-white/50"
              placeholder="Enter amount"
            />
          </div>

          {/* From Currency */}
          <div className="mb-4">
            <label className="block text-white/90 text-sm font-medium mb-2">From</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
            >
              {currencies.map(currency => (
                <option key={currency.code} value={currency.code} className="bg-gray-800">
                  {currency.symbol} {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center -my-2 mb-2">
            <button
              onClick={swapCurrencies}
              className="bg-white/20 hover:bg-white/30 border border-white/30 rounded-full p-3 transition-all active:scale-95"
            >
              <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M7 16V4M7 4L3 8M7 4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/>
              </svg>
            </button>
          </div>

          {/* To Currency */}
          <div className="mb-6">
            <label className="block text-white/90 text-sm font-medium mb-2">To</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
            >
              {currencies.map(currency => (
                <option key={currency.code} value={currency.code} className="bg-gray-800">
                  {currency.symbol} {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>

          {/* Result */}
          {result && (
            <div className="bg-linear-to-r from-green-500/20 to-blue-500/20 border border-white/30 rounded-xl p-6 mb-6">
              <div className="text-white/70 text-sm mb-1">Converted Amount</div>
              <div className="text-white text-4xl font-bold">
                {getSymbol(toCurrency)} {parseFloat(result).toLocaleString()}
              </div>
              <div className="text-white/60 text-sm mt-2">
                1 {fromCurrency} = {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)} {toCurrency}
              </div>
            </div>
          )}

          {/* Refresh Button */}
          <button
            onClick={fetchExchangeRates}
            disabled={loading}
            className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3 rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Updating...' : 'Refresh Rates'}
          </button>

          {/* Last Updated */}
          {lastUpdated && (
            <p className="text-white/50 text-xs text-center mt-4">
              Last updated: {lastUpdated}
            </p>
          )}
        </div>

        {/* Popular Conversions */}
        <div className="mt-6 bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <h3 className="text-white font-semibold mb-3">Quick Reference</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-white/80">
              <span>1 USD =</span>
              <span className="font-mono">{rates.PKR?.toFixed(2)} PKR</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>1 EUR =</span>
              <span className="font-mono">{(rates.PKR / rates.EUR)?.toFixed(2)} PKR</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>1 GBP =</span>
              <span className="font-mono">{(rates.PKR / rates.GBP)?.toFixed(2)} PKR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}