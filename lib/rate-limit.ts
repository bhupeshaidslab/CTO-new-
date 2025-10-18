const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

interface RateLimitEntry {
  count: number;
  expiresAt: number;
}

const requestCounts = new Map<string, RateLimitEntry>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfter?: number;
}

export function checkRateLimit(identifier: string | null | undefined): RateLimitResult {
  const key = identifier ?? "anonymous";
  const now = Date.now();
  const entry = requestCounts.get(key);

  if (!entry || entry.expiresAt <= now) {
    requestCounts.set(key, {
      count: 1,
      expiresAt: now + RATE_LIMIT_WINDOW_MS
    });
    return { allowed: true };
  }

  if (entry.count < RATE_LIMIT_MAX_REQUESTS) {
    entry.count += 1;
    requestCounts.set(key, entry);
    return { allowed: true };
  }

  const retryAfter = Math.ceil((entry.expiresAt - now) / 1000);
  return { allowed: false, retryAfter };
}

export function getRateLimitConfig() {
  return {
    windowMs: RATE_LIMIT_WINDOW_MS,
    maxRequests: RATE_LIMIT_MAX_REQUESTS
  };
}

function pruneExpiredEntries() {
  const now = Date.now();
  for (const [key, entry] of requestCounts.entries()) {
    if (entry.expiresAt <= now) {
      requestCounts.delete(key);
    }
  }
}

setInterval(pruneExpiredEntries, RATE_LIMIT_WINDOW_MS).unref?.();
