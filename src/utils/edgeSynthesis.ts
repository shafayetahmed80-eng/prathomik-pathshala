import type { WordTimingItem } from "./ttsProviders";

export interface EdgeSynthResult {
  buffer: Buffer;
  words: WordTimingItem[];
  durationMs: number;
}

export interface CoalescedRetryOptions {
  maxAttempts?: number;
  baseDelayMs?: number;
  circuitTracker?: EdgeCircuitTracker;
}

/**
 * Tracks consecutive exhausted Edge TTS failures and opens a temporary cooldown
 * circuit without tripping on transient single-attempt glitches.
 */
export class EdgeCircuitTracker {
  private consecutiveFailures = 0;
  private openUntil = 0;
  private readonly maxFailures: number;
  private readonly cooldownMs: number;

  constructor(maxFailures = 4, cooldownMs = 20000) {
    this.maxFailures = Math.max(1, Math.floor(maxFailures));
    this.cooldownMs = Math.max(0, cooldownMs);
  }

  isOpen(now = Date.now()): boolean {
    return now < this.openUntil;
  }

  recordFailure(now = Date.now()): boolean {
    this.consecutiveFailures += 1;
    if (this.consecutiveFailures >= this.maxFailures) {
      this.openUntil = now + this.cooldownMs;
      return true;
    }
    return false;
  }

  recordSuccess(): void {
    this.consecutiveFailures = 0;
    this.openUntil = 0;
  }

  getFailures(): number {
    return this.consecutiveFailures;
  }
}

/**
 * Sanitizes a fallback reason string for safe inclusion in an HTTP header value
 * (strips CR/LF, control chars, non-ASCII characters, and bounds length).
 */
export function sanitizeFallbackReason(reason?: string, maxLen = 120): string | undefined {
  if (!reason || !reason.trim()) return undefined;
  const cleaned = reason
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen)
    .trim();
  return cleaned || "fallback";
}

const inFlightMap = new Map<string, Promise<EdgeSynthResult>>();

/**
 * Deduplicates concurrent identical Edge TTS synthesis requests (single-flight)
 * and retries transient failures across bounded attempts with jittered backoff.
 */
export function synthesizerWithCoalescedRetry(
  key: string,
  synthAttemptFn: (attemptIndex: number) => Promise<EdgeSynthResult>,
  options?: CoalescedRetryOptions
): Promise<EdgeSynthResult> {
  const existing = inFlightMap.get(key);
  if (existing) {
    return existing;
  }

  const maxAttempts = Math.max(1, Math.floor(options?.maxAttempts ?? 3));
  const baseDelayMs = Math.max(0, options?.baseDelayMs ?? 100);
  const circuitTracker = options?.circuitTracker;

  const runPromise = (async () => {
    let lastErr: unknown;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const result = await synthAttemptFn(attempt);
        circuitTracker?.recordSuccess();
        return result;
      } catch (err) {
        lastErr = err;
        if (attempt < maxAttempts) {
          const delayMs =
            baseDelayMs > 0
              ? baseDelayMs * attempt + Math.floor(Math.random() * Math.max(1, Math.round(baseDelayMs * 0.4)))
              : 0;
          await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
      }
    }
    circuitTracker?.recordFailure();
    throw lastErr instanceof Error
      ? lastErr
      : new Error(typeof lastErr === "string" ? lastErr : "Edge TTS synthesis failed");
  })();

  const tracked = runPromise.finally(() => {
    if (inFlightMap.get(key) === tracked) {
      inFlightMap.delete(key);
    }
  });

  inFlightMap.set(key, tracked);
  return tracked;
}
