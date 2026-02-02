import React from 'react';
import { TrendingUp, TrendingDown, Coins, Disc } from 'lucide-react';

const MetalCard = ({ type, data, loading }) => {
  const isGold = type === 'gold';
  const label = isGold ? 'Gold' : 'Silver';
  const symbol = isGold ? 'XAU' : 'XAG';
  const gradientClass = isGold ? 'text-gradient-gold' : 'text-gradient-silver';
  
  // Format currency in INR
  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  const change = data?.change || 0;
  const isPositive = change >= 0;

  return (
    <div className="glass-panel p-6" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Decorative Blob */}
      <div 
        style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          filter: 'blur(60px)',
          opacity: 0.15,
          background: isGold ? '#F59E0B' : '#94A3B8',
          pointerEvents: 'none'
        }}
      ></div>
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6" style={{ position: 'relative', zIndex: 10 }}>
        <div>
          <h2 className={`text-2xl font-bold ${gradientClass}`}>
            {label} <span className="text-secondary text-sm ml-1">/ INR</span>
          </h2>
          <p className="text-sm text-secondary mt-1">Live Spot Rates</p>
        </div>
        <div className={`icon-box ${isGold ? 'gold' : 'silver'}`}>
          {isGold ? <Coins size={24} /> : <Disc size={24} />}
        </div>
      </div>

      {/* Main Breakdown Grid */}
      <div className="flex flex-col gap-4" style={{ position: 'relative', zIndex: 10 }}>
        
        {loading ? (
           <div className="space-y-4">
              <div className="h-16 w-full bg-white/5 rounded-xl animate-pulse"></div>
              <div className="h-16 w-full bg-white/5 rounded-xl animate-pulse"></div>
              <div className="h-16 w-full bg-white/5 rounded-xl animate-pulse"></div>
           </div>
        ) : (
          <>
            {/* Rates Display */}
            <div className="grid gap-3">
              {isGold ? (
                <>
                  <RateRow label="24k Pure Gold" sub="10 Grams" price={data?.rates?.k24} isMain />
                  <RateRow label="22k Standard" sub="10 Grams" price={data?.rates?.k22} />
                  <RateRow label="18k Jewelry" sub="10 Grams" price={data?.rates?.k18} />
                </>
              ) : (
                <>
                  <RateRow label="Silver (1 Kg)" sub="Fine Silver" price={data?.rates?.kg} isMain />
                  <RateRow label="Silver (10g)" sub="Coin/Bar" price={data?.rates?.g10} />
                </>
              )}
            </div>
            
            {/* Market Status */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
               <div className="flex items-center gap-2">
                 <div className={`badge-change ${isPositive ? 'positive' : 'negative'}`}>
                   {isPositive ? <TrendingUp size={14} style={{ marginRight: 4 }} /> : <TrendingDown size={14} style={{ marginRight: 4 }} />}
                   <span>{Math.abs(change).toFixed(2)}%</span>
                 </div>
                 <span className="text-xs text-secondary">Global 24h Change</span>
               </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Sub-component for individual rate rows
const RateRow = ({ label, sub, price, isMain = false }) => {
  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  return (
    <div className={`flex justify-between items-center p-3 rounded-xl transition-colors ${isMain ? 'bg-white/5 border border-white/10' : 'hover:bg-white/5'}`}>
      <div>
        <div className={`font-semibold ${isMain ? 'text-lg text-white' : 'text-slate-300'}`}>{label}</div>
        <div className="text-xs text-secondary">{sub}</div>
      </div>
      <div className={`font-mono font-bold ${isMain ? 'text-2xl text-white' : 'text-lg text-slate-200'}`}>
        {formatINR(price)}
      </div>
    </div>
  );
};

export default MetalCard;
