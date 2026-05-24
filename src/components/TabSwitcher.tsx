import React from 'react';

export type TabType = 'stopwatch' | 'timer';

interface TabSwitcherProps {
  activeTab: TabType;
  onChange: (tab: TabType) => void;
}

export const TabSwitcher: React.FC<TabSwitcherProps> = ({ activeTab, onChange }) => {
  return (
    <div className="tab-switcher">
      <div 
        className="tab-indicator"
        style={{
          width: 'calc(50% - 0.35rem)',
          transform: `translateX(${activeTab === 'stopwatch' ? '0' : '100%'})`,
        }}
      />
      <button 
        className={`tab-btn ${activeTab === 'stopwatch' ? 'active' : ''}`}
        onClick={() => onChange('stopwatch')}
        aria-label="Switch to Stopwatch"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" style={{ fill: 'none' }}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        Stopwatch
      </button>
      <button 
        className={`tab-btn ${activeTab === 'timer' ? 'active' : ''}`}
        onClick={() => onChange('timer')}
        aria-label="Switch to Timer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" style={{ fill: 'none' }}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
          <path d="M12 2v2" strokeLinecap="round" />
          <path d="M12 20v2" strokeLinecap="round" />
          <path d="M4 12H2" strokeLinecap="round" />
          <path d="M22 12h-2" strokeLinecap="round" />
        </svg>
        Timer
      </button>
    </div>
  );
};
