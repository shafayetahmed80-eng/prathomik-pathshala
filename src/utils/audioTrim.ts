export interface AudioTrimOptions {
  /** Absolute peak amplitude floor (~ -47 dB default). */
  threshold?: number;
  /** Leading margin preserved before first active sample (ms). */
  padStartMs?: number;
  /** Trailing margin preserved after last active sample (ms). */
  padEndMs?: number;
}

export interface TrimmedSampleBounds {
  startSample: number;
  endSample: number;
}

/**
 * Scans mono/envelope PCM samples to locate active speech bounds without clipping
 * attack transients or soft consonant tails. Silent or invalid inputs return `[0, samples.length]`.
 */
export function computeTrimmedSampleBounds(
  samples: ArrayLike<number>,
  sampleRate: number,
  options?: AudioTrimOptions
): TrimmedSampleBounds {
  const length = samples?.length ?? 0;
  if (length <= 0 || !Number.isFinite(sampleRate) || sampleRate <= 0) {
    return { startSample: 0, endSample: Math.max(0, length) };
  }

  const threshold = Math.max(0, options?.threshold ?? 0.0045);
  const padStartMs = Math.max(0, options?.padStartMs ?? 20);
  const padEndMs = Math.max(0, options?.padEndMs ?? 65);

  let firstActive = -1;
  let lastActive = -1;

  for (let i = 0; i < length; i++) {
    const amp = Math.abs(samples[i]);
    if (Number.isFinite(amp) && amp >= threshold) {
      if (firstActive === -1) firstActive = i;
      lastActive = i;
    }
  }

  if (firstActive === -1 || lastActive === -1) {
    return { startSample: 0, endSample: length };
  }

  const padStartSamples = Math.round((padStartMs / 1000) * sampleRate);
  const padEndSamples = Math.round((padEndMs / 1000) * sampleRate);

  const startSample = Math.max(0, firstActive - padStartSamples);
  const endSample = Math.min(length, lastActive + 1 + padEndSamples);

  if (endSample <= startSample) {
    return { startSample: 0, endSample: length };
  }

  return { startSample, endSample };
}
