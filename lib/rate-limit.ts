type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

type RateLimitOptions = {
  /** Max requests in the window. */
  limit?: number;
  /** Window length in milliseconds. */
  windowMs?: number;
};

/**
 * Simple in-memory rate limiter (per serverless instance).
 * Enough to blunt basic spam; not a global distributed store.
 */
export function checkRateLimit(
  key: string,
  { limit = 5, windowMs = 15 * 60 * 1000 }: RateLimitOptions = {},
) {
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true as const, remaining: limit - 1 };
  }

  if (current.count >= limit) {
    return {
      ok: false as const,
      remaining: 0,
      retryAfterMs: current.resetAt - now,
    };
  }

  current.count += 1;
  buckets.set(key, current);
  return { ok: true as const, remaining: limit - current.count };
}
