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
