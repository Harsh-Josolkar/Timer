import React, { useEffect } from 'react';
import { useStopwatch } from '../hooks/useStopwatch';
import { formatStopwatch } from '../utils/timeFormatter';

interface StopwatchProps {
  isActive: boolean;
}

export const Stopwatch: React.FC<StopwatchProps> = ({ isActive }) => {
  const {
    time,
    isRunning,
    laps,
    start,
    pause,
    reset,
    recordLap,
    fastestLapIndex,
    slowestLapIndex,
  } = useStopwatch();

  const { hours, minutes, seconds, centiseconds, hasHours } = formatStopwatch(time);

  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;

      const key = e.key.toLowerCase();
      if (e.code === 'Space') {
        e.preventDefault();
        if (isRunning) {
          pause();
        } else {
          start();
        }
      } else if (key === 'l') {
        if (isRunning) recordLap();
      } else if (key === 'r') {
        if (!isRunning) reset();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, isRunning, start, pause, recordLap, reset]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
      <div className="dial-container">
        <svg className="dial-svg">
          <defs>
            <linearGradient id="emeraldMintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="roseCoralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#fb7185" />
            </linearGradient>
          </defs>
          <circle className="dial-track" cx="140" cy="140" r="130" />
          <circle 
            className="dial-progress" 
            cx="140" 
            cy="140" 
            r="130" 
            strokeDasharray={2 * Math.PI * 130}
            strokeDashoffset={
              isRunning
                ? 2 * Math.PI * 130 * (1 - (time % 60000) / 60000)
                : 2 * Math.PI * 130
            }
            style={{
              stroke: isRunning ? 'url(#emeraldMintGrad)' : 'rgba(255,255,255,0.06)',
              transition: isRunning ? 'none' : 'stroke-dashoffset 0.3s ease',
              filter: isRunning ? 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))' : 'none'
            }}
          />
        </svg>

        <div className="time-display">
          <div className="digital-clock">
            {hasHours && <span>{hours}:</span>}
            <span>{minutes}</span>
            <span>:</span>
            <span>{seconds}</span>
            <span className="milliseconds">.{centiseconds}</span>
          </div>
          <div className="dial-label">Stopwatch</div>
        </div>
      </div>

      <div className="controls-grid">
        {isRunning ? (
          <button 
            className="btn btn-secondary" 
            onClick={recordLap}
            aria-label="Record Lap"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 15l3-3m0 0l-3-3m3 3h-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Lap <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(L)</span>
          </button>
        ) : (
          <button 
            className="btn btn-secondary" 
            onClick={reset}
            disabled={time === 0}
            aria-label="Reset Stopwatch"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            Reset <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(R)</span>
          </button>
        )}

        {isRunning ? (
          <button 
            className="btn btn-danger" 
            onClick={pause}
            aria-label="Pause Stopwatch"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ fill: 'currentColor' }}>
              <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 01.75-.75H9a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H7.5a.75.75 0 01-.75-.75V5.25zm7.5 0A.75.75 0 0115 4.5h1.5a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75V5.25z" clipRule="evenodd" />
            </svg>
            Pause <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(Space)</span>
          </button>
        ) : (
          <button 
            className="btn btn-success" 
            onClick={start}
            aria-label="Start Stopwatch"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ fill: 'currentColor' }}>
              <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
            </svg>
            Start <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(Space)</span>
          </button>
        )}
      </div>

      {laps.length > 0 && (
        <div className="laps-container">
          {laps.map((lap, index) => {
            const isFastest = index === fastestLapIndex;
            const isSlowest = index === slowestLapIndex;
            
            const lapTimeFormatted = formatStopwatch(lap.lapTime);
            const splitTimeFormatted = formatStopwatch(lap.splitTime);

            return (
              <div 
                key={lap.id} 
                className={`lap-item ${isFastest ? 'fastest' : ''} ${isSlowest ? 'slowest' : ''}`}
              >
                <div className="lap-meta">
                  <span className="lap-number">Lap {lap.id}</span>
                  {isFastest && <span className="lap-tag tag-fastest">Fastest</span>}
                  {isSlowest && <span className="lap-tag tag-slowest">Slowest</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.15rem' }}>
                  <span className="lap-time">
                    {lapTimeFormatted.hours !== '00' && `${lapTimeFormatted.hours}:`}
                    {lapTimeFormatted.minutes}:{lapTimeFormatted.seconds}
                    <span style={{ fontSize: '0.85em', opacity: 0.6 }}>.{lapTimeFormatted.centiseconds}</span>
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    Split: {splitTimeFormatted.hours !== '00' && `${splitTimeFormatted.hours}:`}
                    {splitTimeFormatted.minutes}:{splitTimeFormatted.seconds}.{splitTimeFormatted.centiseconds}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
