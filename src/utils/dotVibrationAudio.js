const MIN_BASE_FREQ = 40;
const MAX_BASE_FREQ = 280;

export function createVibrationAudio() {
  let ctx = null;
  let oscA = null;
  let oscB = null;
  let gain = null;
  let filter = null;

  const init = () => {
    if (ctx) return;

    ctx = new (window.AudioContext || window.webkitAudioContext)();
    gain = ctx.createGain();
    gain.gain.value = 0;

    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 350;
    filter.Q.value = 0.6;

    oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscB = ctx.createOscillator();
    oscB.type = 'triangle';

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscA.start();
    oscB.start();
  };

  const unlock = async () => {
    init();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
  };

  const update = (progress, timeSeconds, amp) => {
    if (!ctx || !oscA || !oscB || !gain || !filter) return;

    const baseFreq = MIN_BASE_FREQ + progress * (MAX_BASE_FREQ - MIN_BASE_FREQ);
    const wobble =
      Math.sin(timeSeconds * 52.7) * 2.2 * progress +
      Math.sin(timeSeconds * 37.3) * 1.1 * progress +
      Math.sin(timeSeconds * 91.1) * 0.5 * progress;
    const freq = Math.max(20, baseFreq + wobble);
    const now = ctx.currentTime;

    oscA.frequency.setTargetAtTime(freq, now, 0.025);
    oscB.frequency.setTargetAtTime(freq * 1.014, now, 0.025);
    filter.frequency.setTargetAtTime(280 + progress * 1400 + amp * 40, now, 0.06);

    const volume = 0.006 + progress * 0.024;
    gain.gain.setTargetAtTime(volume, now, 0.1);
  };

  const silence = () => {
    if (!gain || !ctx) return;
    gain.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
  };

  const dispose = () => {
    silence();
    try {
      oscA?.stop();
      oscB?.stop();
    } catch {
      // Oscillator may already be stopped.
    }
    oscA = null;
    oscB = null;
    void ctx?.close();
    ctx = null;
    gain = null;
    filter = null;
  };

  return { unlock, update, silence, dispose };
}
