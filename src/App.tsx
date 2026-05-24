import { useState, useEffect } from 'react';
import { TabSwitcher } from './components/TabSwitcher';
import type { TabType } from './components/TabSwitcher';
import { Stopwatch } from './components/Stopwatch';
import { Timer } from './components/Timer';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('stopwatch');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;

      if (e.key.toLowerCase() === 't') {
        setActiveTab((prev) => (prev === 'stopwatch' ? 'timer' : 'stopwatch'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main className="app-container" id="chronos-app-root">
      <header className="app-header">
        <h1 className="app-logo">CHRONOS</h1>
        <span className="app-subtitle">Precision Suite</span>
      </header>
      <TabSwitcher activeTab={activeTab} onChange={setActiveTab} />
      {activeTab === 'stopwatch' ? (
        <Stopwatch isActive={activeTab === 'stopwatch'} />
      ) : (
        <Timer isActive={activeTab === 'timer'} />
      )}
      <footer className="keyboard-shortcuts-bar" aria-label="Keyboard Shortcuts Info">
        <span>Toggle Tab: <kbd className="kbd-pill">T</kbd></span>
        <span>Start/Pause: <kbd className="kbd-pill">Space</kbd></span>
        {activeTab === 'stopwatch' ? (
          <>
            <span>Lap: <kbd className="kbd-pill">L</kbd></span>
            <span>Reset: <kbd className="kbd-pill">R</kbd></span>
          </>
        ) : (
          <>
            <span>Reset: <kbd className="kbd-pill">R</kbd></span>
            <span>Cancel: <kbd className="kbd-pill">Esc</kbd></span>
          </>
        )}
      </footer>
    </main>
  );
}

export default App;
