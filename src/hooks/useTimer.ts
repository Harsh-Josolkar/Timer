import { useState, useRef, useCallback, useEffect } from 'react';

interface UseTimerReturn {
  remainingTime: number;
  totalDuration: number;
  isRunning: boolean;
  isAlertActive: boolean;
  setDuration: (seconds: number) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  clear: () => void;
  dismissAlert: () => void;
}

export function useTimer(onComplete?: () => void, onDismiss?: () => void): UseTimerReturn {
  const [totalDuration, setTotalDuration] = useState<number>(0);
  const [remainingTime, setRemainingTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isAlertActive, setIsAlertActive] = useState<boolean>(false);

  const intervalRef = useRef<number | null>(null);
  const endTimeRef = useRef<number>(0);
  const remainingTimeRef = useRef<number>(0);

  const setDuration = useCallback((seconds: number) => {
    if (isRunning) return;
    setTotalDuration(seconds);
    setRemainingTime(seconds);
    remainingTimeRef.current = seconds;
    setIsAlertActive(false);
  }, [isRunning]);

  const pause = useCallback(() => {
    if (!isRunning) return;
    
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    const exactRemaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
    setRemainingTime(exactRemaining);
    remainingTimeRef.current = exactRemaining;
  }, [isRunning]);

  const start = useCallback(() => {
    if (isRunning || remainingTimeRef.current <= 0) return;
    
    setIsRunning(true);
    setIsAlertActive(false);
    
    endTimeRef.current = Date.now() + remainingTimeRef.current * 1000;
    
    intervalRef.current = window.setInterval(() => {
      const now = Date.now();
      const timeLeft = Math.max(0, Math.ceil((endTimeRef.current - now) / 1000));
      
      setRemainingTime(timeLeft);
      remainingTimeRef.current = timeLeft;
      
      if (timeLeft <= 0) {
        setIsRunning(false);
        setIsAlertActive(true);
        
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        
        if (onComplete) {
          onComplete();
        }
      }
    }, 100);
  }, [isRunning, onComplete]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsAlertActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRemainingTime(totalDuration);
    remainingTimeRef.current = totalDuration;
  }, [totalDuration]);

  const clear = useCallback(() => {
    setIsRunning(false);
    setIsAlertActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTotalDuration(0);
    setRemainingTime(0);
    remainingTimeRef.current = 0;
  }, []);

  const dismissAlert = useCallback(() => {
    setIsAlertActive(false);
    if (onDismiss) {
      onDismiss();
    }
  }, [onDismiss]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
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
  };
}
