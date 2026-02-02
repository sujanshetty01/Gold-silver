import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MetalCard from './components/MetalCard';
import { useMetalPrices } from './hooks/useMetalPrices';
import { ShieldAlert, CheckCircle, Info, ExternalLink } from 'lucide-react';

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('goldapi_key') || '');
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState('');
  
  const { prices, loading, error, usingMock, lastUpdated, refetch } = useMetalPrices(apiKey);

  const handleSaveKey = () => {
    localStorage.setItem('goldapi_key', tempKey);
    setApiKey(tempKey);
    setShowSettings(false);
  };

  const handleClearKey = () => {
    localStorage.removeItem('goldapi_key');
    setApiKey('');
    setTempKey('');
    setShowSettings(false);
  };

  useEffect(() => {
    setTempKey(apiKey);
  }, [apiKey]);

  return (
    <div className="container">
      <Header onOpenSettings={() => setShowSettings(true)} />

      {error && !usingMock && (
        <div className="glass-panel p-4 mb-8" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
          <div className="flex items-center gap-2 text-secondary" style={{ color: '#EF4444' }}>
            <ShieldAlert size={20} />
            <span className="font-medium">Error: {error}</span>
          </div>
          <p className="text-sm mt-2 opacity-80">Reverting to mock data...</p>
        </div>
      )}

      {/* Info Banner about Taxes */}
      <div className="mb-6 flex items-start gap-2 text-xs text-secondary opacity-70 px-2">
         <Info size={14} className="mt-0.5" />
         <p>
           Rates shown include estimated Indian Import Duty (6%) and GST (3%) to match local market prices.
           <br/>Actual Rates = <code>Spot Price + ~9.2% Tax</code>
         </p>
      </div>

      <div className="grid grid-responsive gap-6">
        <MetalCard type="gold" data={prices.gold} loading={loading} />
        <MetalCard type="silver" data={prices.silver} loading={loading} />
      </div>

      <div className="mt-6 flex justify-between items-center text-sm text-secondary">
        <div>
          {lastUpdated && (
             <p>Updated: {lastUpdated.toLocaleTimeString()}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
            {usingMock ? (
            <>
              <Info size={14} />
              <span>Demo Mode (Simulated Data)</span>
            </>
            ) : (
            <>
             <CheckCircle size={14} className="text-secondary" style={{ color: '#10B981' }} />
             <span>Live Data (GoldAPI.io)</span>
            </>
            )}
        </div>
      </div>

      {showSettings && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div className="glass-panel p-6" style={{ width: '90%', maxWidth: '400px' }}>
            <h3 className="text-xl font-bold mb-4">Settings</h3>
            <p className="text-sm text-secondary mb-4">
              To get <strong>Official Live Spot Rates</strong>, you need a free API key from 
              <a 
                href="https://www.goldapi.io/" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1 inline-flex ml-1 hover:underline"
                style={{ color: '#F59E0B' }}
              >
                GoldAPI.io <ExternalLink size={12}/>
              </a>.
            </p>
            
            <div className="mb-4">
              <label className="text-xs text-secondary mb-1 block">API Key</label>
              <input 
                type="text" 
                className="input-glass"
                placeholder="Paste key here (e.g. goldapi-xxxxxxxx-io)"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
              />
            </div>

            <div className="flex justify-between gap-4">
              <button 
                onClick={() => setShowSettings(false)}
                className="btn-icon"
                style={{ fontSize: '0.875rem' }}
              >
                Cancel
              </button>
              <div className="flex gap-2">
                {apiKey && (
                  <button 
                    onClick={handleClearKey}
                    className="btn-icon"
                    style={{ color: '#EF4444', fontSize: '0.875rem' }}
                  >
                    Clear Key
                  </button>
                )}
                <button 
                  onClick={handleSaveKey}
                  className="btn-primary"
                >
                  Save
                </button>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10">
               <p className="text-xs text-secondary text-center">
                 Note: Free tier allows ~100 requests/month.
               </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
