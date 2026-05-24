import React, { useState, useEffect } from 'react';
import { useTimer } from '../hooks/useTimer';
import { formatTimer } from '../utils/timeFormatter';
import { startAlarm, stopAlarm } from '../utils/audio';

interface TimerProps {
  isActive: boolean;
}

export const Timer: React.FC<TimerProps> = ({ isActive }) => {
  const [inputHrs, setInputHrs] = useState<string>('00');
  const [inputMins, setInputMins] = useState<string>('05');
  const [inputSecs, setInputSecs] = useState<string>('00');

  const {
    remainingTime,
    totalDuration,
    isRunning,
    isAlertActive,
    setDuration,
    start,
    pause,
    reset,
    clear,
    dismissAlert,
  } = useTimer(
    () => {
      startAlarm();
    },
    () => {
      stopAlarm();
    }
  );

  const { hours, minutes, seconds } = formatTimer(remainingTime);
  const showHours = totalDuration >= 3600;

  useEffect(() => {
    return () => {
      stopAlarm();
    };
  }, []);

  const handleInputChange = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>,
    max: number
  ) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned === '') {
      setter('');
      return;
    }
    const numeric = Math.min(max, parseInt(cleaned, 10));
    setter(String(numeric).padStart(2, '0'));
  };

  const handleInputBlur = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (value === '') {
      setter('00');
    } else {
      setter(value.padStart(2, '0'));
    }
  };

  const handleStartTimer = () => {
    const hrs = parseInt(inputHrs, 10) || 0;
    const mins = parseInt(inputMins, 10) || 0;
    const secs = parseInt(inputSecs, 10) || 0;

    const totalSeconds = hrs * 3600 + mins * 60 + secs;

    if (totalSeconds <= 0) return;

    setDuration(totalSeconds);

    setTimeout(() => {
      start();
    }, 10);
  };

  const handlePresetSelect = (seconds: number) => {
    setDuration(seconds);

    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    setInputHrs(String(hrs).padStart(2, '0'));
    setInputMins(String(mins).padStart(2, '0'));
    setInputSecs(String(secs).padStart(2, '0'));

    setTimeout(() => {
      start();
    }, 10);
  };

  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isInputActive = document.activeElement?.tagName === 'INPUT';

      if (isInputActive) {
        if (e.key === 'Enter') {
          e.preventDefault();
          (document.activeElement as HTMLInputElement).blur();
          handleStartTimer();
        } else if (e.key === 'Escape') {
          (document.activeElement as HTMLInputElement).blur();
        }
        return;
      }

      const key = e.key.toLowerCase();
      if (e.code === 'Space') {
        e.preventDefault();
        if (totalDuration > 0) {
          if (isRunning) {
            pause();
          } else {
            start();
          }
        }
      } else if (key === 'r') {
        if (totalDuration > 0) reset();
      } else if (e.key === 'Escape') {
        if (totalDuration > 0) clear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, isRunning, totalDuration, inputHrs, inputMins, inputSecs, start, pause, reset, clear]);

  const dashArray = 2 * Math.PI * 130;
  const progressRatio = totalDuration > 0 ? remainingTime / totalDuration : 0;
  const dashOffset = dashArray * (1 - progressRatio);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      {isAlertActive && (
        <div className="alert-overlay">
          <div className="alert-ring-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a9.041 9.041 0 01-1.258-.781c-1.127-.752-1.93-1.9-2.351-3.07m-.001 0a9.01 9.01 0 01-.17-1.697V11h-.002c0-.007 0-.013-.001-.02a2.001 2.001 0 00-.853-1.572L9 8.25m4.857 8.832a9.001 9.001 0 01-4.857 0m4.857 0a8.96 8.96 0 001.543-1.614M9 17.082a9.043 9.043 0 001.258-.781c1.127-.852 1.93-1.9 2.351-3.07m-.001 0a9.01 9.01 0 00.17-1.697V11h.002c0-.007 0-.013.001-.02a2.001 2.001 0 01.853-1.572L15 8.25m-6 8.832a9.001 9.001 0 004.857 0M9 17.082a8.96 8.96 0 01-1.543-1.614m1.543 1.614h-.001a8.98 8.98 0 01-1.542-1.614M12 2.25c-4.28 0-7.75 3.47-7.75 7.75V11c0 1.25-.5 2.45-1.39 3.32-.4.39-.12 1.08.44 1.08h17.4c.56 0 .84-.69.44-1.08-.89-.87-1.39-2.07-1.39-3.32V10c0-4.28-3.47-7.75-7.75-7.75z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17.25v.75a2.25 2.25 0 004.5 0v-.75" />
            </svg>
          </div>
          <div>
            <h2 className="alert-title">Time's Up!</h2>
            <p className="alert-message">Your custom countdown timer has completed.</p>
          </div>
          <button
            className="btn btn-danger"
            onClick={dismissAlert}
            style={{ width: '80%', padding: '1.15rem', fontSize: '1rem', fontWeight: 700 }}
            aria-label="Dismiss Alarm"
          >
            Dismiss Alert
          </button>
        </div>
      )}

      {totalDuration === 0 ? (
        <div className="timer-setup">
          <div className="input-digits-container">
            <div className="digit-input-group">
              <span className="digit-input-label">Hours</span>
              <input
                type="text"
                className="digit-input"
                value={inputHrs}
                onChange={(e) => handleInputChange(e.target.value, setInputHrs, 99)}
                onBlur={() => handleInputBlur(inputHrs, setInputHrs)}
                aria-label="Hours input"
              />
            </div>
            <span className="input-separator">:</span>
            <div className="digit-input-group">
              <span className="digit-input-label">Mins</span>
              <input
                type="text"
                className="digit-input"
                value={inputMins}
                onChange={(e) => handleInputChange(e.target.value, setInputMins, 59)}
                onBlur={() => handleInputBlur(inputMins, setInputMins)}
                aria-label="Minutes input"
              />
            </div>
            <span className="input-separator">:</span>
            <div className="digit-input-group">
              <span className="digit-input-label">Secs</span>
              <input
                type="text"
                className="digit-input"
                value={inputSecs}
                onChange={(e) => handleInputChange(e.target.value, setInputSecs, 59)}
                onBlur={() => handleInputBlur(inputSecs, setInputSecs)}
                aria-label="Seconds input"
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
            <span className="preset-title">Quick Presets</span>
            <div className="presets-grid">
              <button className="preset-btn" onClick={() => handlePresetSelect(60)}>1m</button>
              <button className="preset-btn" onClick={() => handlePresetSelect(180)}>3m</button>
              <button className="preset-btn" onClick={() => handlePresetSelect(300)}>5m</button>
              <button className="preset-btn" onClick={() => handlePresetSelect(600)}>10m</button>
              <button className="preset-btn" onClick={() => handlePresetSelect(900)}>15m</button>
              <button className="preset-btn" onClick={() => handlePresetSelect(1500)}>25m</button>
              <button className="preset-btn" onClick={() => handlePresetSelect(2700)}>45m</button>
              <button className="preset-btn" onClick={() => handlePresetSelect(3600)}>1h</button>
            </div>
          </div>

          <button
            className="btn btn-primary"
            onClick={handleStartTimer}
            disabled={parseInt(inputHrs,10) === 0 && parseInt(inputMins,10) === 0 && parseInt(inputSecs,10) === 0}
            style={{ width: '100%', marginTop: '0.5rem' }}
            aria-label="Start Timer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ fill: 'currentColor' }}>
              <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
            </svg>
            Start Countdown <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(Enter)</span>
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', animation: 'fadeIn 0.3s ease' }}>
          <div className="dial-container">
            <svg className="dial-svg">
              <defs>
                <linearGradient id="cyanIndigoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <circle className="dial-track" cx="140" cy="140" r="130" />
              <circle
                className="dial-progress"
                cx="140"
                cy="140"
                r="130"
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.4))'
                }}
              />
            </svg>

            <div className="time-display">
              <div className="digital-clock">
                {showHours && <span>{hours}:</span>}
                <span>{minutes}</span>
                <span>:</span>
                <span>{seconds}</span>
              </div>
              <div className="dial-label">Remaining</div>
            </div>
          </div>

          <div className="controls-grid">
            <button
              className="btn btn-secondary"
              onClick={clear}
              aria-label="Cancel timer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Cancel <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(Esc)</span>
            </button>

            <button
              className="btn btn-secondary"
              onClick={reset}
              disabled={remainingTime === totalDuration}
              aria-label="Reset timer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              Reset <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(R)</span>
            </button>

            {isRunning ? (
              <button
                className="btn btn-danger"
                onClick={pause}
                aria-label="Pause timer"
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
                aria-label="Resume timer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ fill: 'currentColor' }}>
                  <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                </svg>
                Resume <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '2px' }}>(Space)</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
