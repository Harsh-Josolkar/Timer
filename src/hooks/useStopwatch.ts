import { useState, useRef, useCallback, useEffect } from 'react';

export interface Lap {
  id: number;
  lapTime: number;
  splitTime: number;
}

interface UseStopwatchReturn {
  time: number;
  isRunning: boolean;
  laps: Lap[];
  start: () => void;
  pause: () => void;
  reset: () => void;
  recordLap: () => void;
  fastestLapIndex: number | null;
  slowestLapIndex: number | null;
}

export function useStopwatch(): UseStopwatchReturn {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<Lap[]>([]);
  
  const intervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const accumulatedTimeRef = useRef<number>(0);

  const start = useCallback(() => {
    if (isRunning) return;
    
    setIsRunning(true);
    startTimeRef.current = Date.now();
    
    intervalRef.current = window.setInterval(() => {
      setTime(Date.now() - startTimeRef.current + accumulatedTimeRef.current);
    }, 10);
  }, [isRunning]);

  const pause = useCallback(() => {
    if (!isRunning) return;
    
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    accumulatedTimeRef.current += Date.now() - startTimeRef.current;
    setTime(accumulatedTimeRef.current);
  }, [isRunning]);

  const reset = useCallback(() => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    accumulatedTimeRef.current = 0;
    startTimeRef.current = 0;
    setTime(0);
    setLaps([]);
  }, []);

  const recordLap = useCallback(() => {
    if (!isRunning) return;
    
    const currentTotal = Date.now() - startTimeRef.current + accumulatedTimeRef.current;
    
    setLaps((prevLaps) => {
      const nextId = prevLaps.length + 1;
      const lastSplit = prevLaps.length > 0 ? prevLaps[0].splitTime : 0;
      const currentLapTime = currentTotal - lastSplit;
      
      const newLap: Lap = {
        id: nextId,
        lapTime: currentLapTime,
        splitTime: currentTotal,
      };
      
      return [newLap, ...prevLaps];
    });
  }, [isRunning]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  let fastestLapIndex: number | null = null;
  let slowestLapIndex: number | null = null;
  
  if (laps.length >= 2) {
    let minTime = Infinity;
    let maxTime = -Infinity;
    
    laps.forEach((lap, index) => {
      if (lap.lapTime < minTime) {
        minTime = lap.lapTime;
        fastestLapIndex = index;
      }
      if (lap.lapTime > maxTime) {
        maxTime = lap.lapTime;
        slowestLapIndex = index;
      }
    });
  }

  return {
    time,
    isRunning,
    laps,
    start,
    pause,
    reset,
    recordLap,
    fastestLapIndex,
    slowestLapIndex,
  };
}
