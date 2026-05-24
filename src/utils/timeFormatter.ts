
export interface StopwatchFormat {
  hours: string;
  minutes: string;
  seconds: string;
  centiseconds: string;
  hasHours: boolean;
}

export function formatStopwatch(ms: number): StopwatchFormat {
  if (ms < 0) ms = 0;

  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((ms % 1000) / 10);

  const pad = (num: number) => String(num).padStart(2, '0');

  return {
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    centiseconds: pad(centiseconds),
    hasHours: hours > 0
  };
}

export interface TimerFormat {
  hours: string;
  minutes: string;
  seconds: string;
}

export function formatTimer(totalSeconds: number): TimerFormat {
  if (totalSeconds < 0) totalSeconds = 0;

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (num: number) => String(num).padStart(2, '0');

  return {
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds)
  };
}
