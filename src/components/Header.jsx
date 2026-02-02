import React from 'react';
import { Gem, Settings } from 'lucide-react';

const Header = ({ onOpenSettings }) => {
  return (
    <header className="flex justify-between items-center py-6 mb-8 border-t" style={{ borderBottom: '1px solid var(--glass-border)', borderTop: 'none' }}>
      <div className="flex items-center gap-3">
        <div style={{
          padding: '0.5rem',
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(148, 163, 184, 0.2))',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <Gem className="text-secondary" size={28} style={{ color: '#F59E0B' }} />
        </div>
        <h1 className="text-2xl font-bold" style={{ 
          background: 'linear-gradient(to right, #fff, #94A3B8)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent' 
        }}>
          Precious Metals
        </h1>
      </div>
      <button 
        onClick={onOpenSettings}
        className="btn-icon"
        title="Settings & API Key"
      >
        <Settings size={20} />
      </button>
    </header>
  );
};

export default Header;
