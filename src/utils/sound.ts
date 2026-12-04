let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Synthesizes a short, crisp paper-card flip sound (soft swish + tactile snap)
 * via Web Audio API so it works offline with zero external audio assets.
 */
export function playCardFlipSound(toBack = true): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Soft paper swish via filtered white noise
    const swishDuration = 0.11;
    const bufferSize = Math.floor(ctx.sampleRate * swishDuration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const channelData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      channelData[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.4, now);
    filter.frequency.setValueAtTime(toBack ? 900 : 2100, now);
    filter.frequency.exponentialRampToValueAtTime(
      toBack ? 2400 : 850,
      now + swishDuration
    );

    const swishGain = ctx.createGain();
    swishGain.gain.setValueAtTime(0.001, now);
    swishGain.gain.linearRampToValueAtTime(0.18, now + 0.02);
    swishGain.gain.exponentialRampToValueAtTime(0.001, now + swishDuration);

    noiseSource.connect(filter);
    filter.connect(swishGain);
    swishGain.connect(ctx.destination);

    noiseSource.start(now);
    noiseSource.stop(now + swishDuration);

    // 2. Subtle card settle click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    const clickStart = now + 0.035;
    const clickDuration = 0.04;

    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(toBack ? 360 : 280, clickStart);
    clickOsc.frequency.exponentialRampToValueAtTime(
      130,
      clickStart + clickDuration
    );

    clickGain.gain.setValueAtTime(0.001, clickStart);
    clickGain.gain.linearRampToValueAtTime(0.07, clickStart + 0.006);
    clickGain.gain.exponentialRampToValueAtTime(
      0.001,
      clickStart + clickDuration
    );

    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);

    clickOsc.start(clickStart);
    clickOsc.stop(clickStart + clickDuration);
  } catch {
    // Ignore errors when AudioContext is blocked or unsupported
  }
}

/**
 * Celebratory ascending arpeggio + subtle firework sparkle pops for a correct answer.
 */
export function playCorrectCelebrationSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.075;
      const duration = idx === notes.length - 1 ? 0.38 : 0.16;

      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(freq * 2, start);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.035, start);
      harmonicGain.gain.exponentialRampToValueAtTime(0.001, start + duration);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(ctx.destination);
      gain.connect(ctx.destination);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + duration);
      harmonic.stop(start + duration);
    });

    // Subtle firework sparkle crackles
    [0.14, 0.27, 0.39].forEach((offset) => {
      const burstStart = now + offset;
      const burstDur = 0.08;
      const bufSize = Math.floor(ctx.sampleRate * burstDur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(2800 + offset * 2200, burstStart);
      hp.Q.setValueAtTime(1.8, burstStart);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.08, burstStart);
      g.gain.exponentialRampToValueAtTime(0.001, burstStart + burstDur);

      src.connect(hp);
      hp.connect(g);
      g.connect(ctx.destination);

      src.start(burstStart);
      src.stop(burstStart + burstDur);
    });
  } catch {
    // Ignore errors when AudioContext is blocked or unsupported
  }
}

/**
 * Gentle descending "sad trombone / wah-wah" tone for an incorrect answer.
 */
export function playWrongSadSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const steps = [
      { freq: 349.23, offset: 0, dur: 0.17, dropTo: 329.63 }, // F4 -> E4
      { freq: 311.13, offset: 0.18, dur: 0.17, dropTo: 293.66 }, // Eb4 -> D4
      { freq: 277.18, offset: 0.36, dur: 0.38, dropTo: 220.0 }, // C#4 -> droop down to A3
    ];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    filter.connect(ctx.destination);

    steps.forEach((step) => {
      const start = now + step.offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(step.freq, start);
      osc.frequency.exponentialRampToValueAtTime(
        step.dropTo,
        start + step.dur
      );

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + step.dur);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(start);
      osc.stop(start + step.dur);
    });
  } catch {
    // Ignore errors when AudioContext is blocked or unsupported
  }
}
