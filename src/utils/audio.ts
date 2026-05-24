let audioCtx: AudioContext | null = null;
let alarmInterval: number | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playChime(ctx: AudioContext) {
  const now = ctx.currentTime;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0, now);
  masterGain.gain.linearRampToValueAtTime(0.3, now + 0.05);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
  masterGain.connect(ctx.destination);

  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(880, now);
  osc1.connect(masterGain);

  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(1320, now);
  osc2.connect(masterGain);

  osc1.start(now);
  osc2.start(now);

  osc1.stop(now + 0.8);
  osc2.stop(now + 0.8);
}

export function startAlarm(): void {
  try {
    const ctx = getAudioContext();
    if (alarmInterval) return;

    playChime(ctx);

    alarmInterval = window.setInterval(() => {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      playChime(ctx);
    }, 1000);
  } catch (error) {
    console.error('Failed to play synthesized alarm:', error);
  }
}

export function stopAlarm(): void {
  if (alarmInterval) {
    clearInterval(alarmInterval);
    alarmInterval = null;
  }
}
