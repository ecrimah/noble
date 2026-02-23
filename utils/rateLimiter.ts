/**
 * Client-side rate limiting utility
 * 
 * SECURITY NOTE: This is a UX enhancement only.
 * Real rate limiting must be implemented server-side to be effective.
 * Attackers can bypass client-side rate limiting.
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

class RateLimiter {
  private storage: Map<string, RateLimitEntry> = new Map();
  private readonly defaultWindowMs: number;
  private readonly defaultMaxRequests: number;

  constructor(defaultWindowMs: number = 60000, defaultMaxRequests: number = 10) {
    this.defaultWindowMs = defaultWindowMs;
    this.defaultMaxRequests = defaultMaxRequests;
  }

  /**
   * Checks if a request should be rate limited
   * @param key - Unique identifier for the rate limit (e.g., IP, user ID, or action type)
   * @param maxRequests - Maximum requests allowed in the window
   * @param windowMs - Time window in milliseconds
   * @returns True if request should be allowed, false if rate limited
   */
  isAllowed(key: string, maxRequests?: number, windowMs?: number): boolean {
    const max = maxRequests ?? this.defaultMaxRequests;
    const window = windowMs ?? this.defaultWindowMs;
    const now = Date.now();

    const entry = this.storage.get(key);

    // No entry exists or window has expired
    if (!entry || now > entry.resetTime) {
      this.storage.set(key, {
        count: 1,
        resetTime: now + window,
      });
      return true;
    }

    // Check if limit exceeded
    if (entry.count >= max) {
      return false;
    }

    // Increment count
    entry.count++;
    return true;
  }

  /**
   * Gets the time remaining until the rate limit resets
   * @param key - Unique identifier for the rate limit
   * @returns Milliseconds until reset, or 0 if not rate limited
   */
  getTimeUntilReset(key: string): number {
    const entry = this.storage.get(key);
    if (!entry) {
      return 0;
    }

    const now = Date.now();
    if (now > entry.resetTime) {
      return 0;
    }

    return entry.resetTime - now;
  }

  /**
   * Resets the rate limit for a given key
   * @param key - Unique identifier for the rate limit
   */
  reset(key: string): void {
    this.storage.delete(key);
  }

  /**
   * Cleans up expired entries (call periodically to prevent memory leaks)
   */
  cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.storage.entries()) {
      if (now > entry.resetTime) {
        this.storage.delete(key);
      }
    }
  }
}

// Create singleton instance
export const rateLimiter = new RateLimiter();

// Cleanup expired entries every 5 minutes
if (typeof window !== 'undefined') {
  setInterval(() => {
    rateLimiter.cleanup();
  }, 5 * 60 * 1000);
}

/**
 * Gets a rate limit key based on user action and optional identifier
 * @param action - The action being rate limited (e.g., 'contact-form', 'chat-message')
 * @param identifier - Optional unique identifier (e.g., user ID, IP hash)
 * @returns Rate limit key
 */
export function getRateLimitKey(action: string, identifier?: string): string {
  // In a real application, you'd want to use a server-side session ID or IP hash
  // For client-side only, we use a combination of action and a stored identifier
  const storedId = typeof window !== 'undefined' 
    ? sessionStorage.getItem('rateLimitId') || Math.random().toString(36).substring(7)
    : 'anonymous';
  
  if (typeof window !== 'undefined' && !sessionStorage.getItem('rateLimitId')) {
    sessionStorage.setItem('rateLimitId', storedId);
  }
  
  return `${action}:${identifier || storedId}`;
}

