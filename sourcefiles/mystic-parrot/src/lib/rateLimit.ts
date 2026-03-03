/**
 * Rate Limiter Utility
 * Implements IP-based and user-based rate limiting with sliding window algorithm
 * OWASP Recommendation: Implement rate limiting to prevent brute force and DoS attacks
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
  firstRequest: number;
}

interface RateLimitConfig {
  windowMs: number;      // Time window in milliseconds
  maxRequests: number;   // Maximum requests per window
  blockDurationMs: number; // How long to block after limit exceeded
}

// In-memory store for rate limiting (use Redis in production for distributed systems)
const rateLimitStore = new Map<string, RateLimitEntry>();

// Default configuration - conservative limits for public API
const DEFAULT_CONFIG: RateLimitConfig = {
  windowMs: 60 * 1000,        // 1 minute window
  maxRequests: 10,            // 10 requests per minute
  blockDurationMs: 5 * 60 * 1000, // 5 minute block after exceeding
};

/**
 * Clean up expired entries periodically to prevent memory leaks
 * OWASP: Prevent resource exhaustion attacks
 */
function cleanupExpiredEntries(): void {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now > entry.resetTime + DEFAULT_CONFIG.blockDurationMs) {
      rateLimitStore.delete(key);
    }
  }
}

// Run cleanup every 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupExpiredEntries, 5 * 60 * 1000);
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetTime: number;
  retryAfter?: number;
}

/**
 * Check if a request should be rate limited
 * @param identifier - Unique identifier (IP address, user ID, or combined)
 * @param config - Optional custom configuration
 * @returns RateLimitResult with status and metadata
 */
export function checkRateLimit(
  identifier: string,
  config: Partial<RateLimitConfig> = {}
): RateLimitResult {
  const { windowMs, maxRequests, blockDurationMs } = { ...DEFAULT_CONFIG, ...config };
  const now = Date.now();
  
  // Sanitize identifier to prevent injection
  const sanitizedId = sanitizeIdentifier(identifier);
  
  let entry = rateLimitStore.get(sanitizedId);
  
  // Check if currently blocked
  if (entry && entry.count >= maxRequests) {
    const blockEndTime = entry.resetTime + blockDurationMs;
    if (now < blockEndTime) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: blockEndTime,
        retryAfter: Math.ceil((blockEndTime - now) / 1000),
      };
    }
    // Block period expired, reset
    entry = undefined;
  }
  
  // Check if window has expired
  if (entry && now > entry.resetTime) {
    entry = undefined;
  }
  
  // Create new entry or update existing
  if (!entry) {
    entry = {
      count: 1,
      resetTime: now + windowMs,
      firstRequest: now,
    };
    rateLimitStore.set(sanitizedId, entry);
    
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetTime: entry.resetTime,
    };
  }
  
  entry.count++;
  rateLimitStore.set(sanitizedId, entry);
  
  const allowed = entry.count <= maxRequests;
  
  return {
    allowed,
    remaining: Math.max(0, maxRequests - entry.count),
    resetTime: entry.resetTime,
    retryAfter: allowed ? undefined : Math.ceil(blockDurationMs / 1000),
  };
}

/**
 * Sanitize identifier to prevent cache poisoning attacks
 * OWASP: Input validation for all user-controlled data
 */
function sanitizeIdentifier(identifier: string): string {
  // Remove any control characters and limit length
  return identifier
    .replace(/[\x00-\x1f\x7f-\x9f]/g, '')
    .slice(0, 256);
}

/**
 * Get client IP from request headers
 * Handles proxied requests (X-Forwarded-For, etc.)
 * OWASP: Properly identify clients behind proxies
 */
export function getClientIP(request: Request): string {
  // Check standard proxy headers in order of trust
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    // Take the first IP (original client) and validate it
    const firstIP = forwardedFor.split(',')[0]?.trim();
    if (firstIP && isValidIP(firstIP)) {
      return firstIP;
    }
  }
  
  const realIP = request.headers.get('x-real-ip');
  if (realIP && isValidIP(realIP)) {
    return realIP;
  }
  
  // Fallback to a hash for anonymous tracking
  return 'anonymous';
}

/**
 * Validate IP address format
 * OWASP: Validate all input data
 */
function isValidIP(ip: string): boolean {
  // IPv4 pattern
  const ipv4Pattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  // IPv6 pattern (simplified)
  const ipv6Pattern = /^([0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}$/;
  
  return ipv4Pattern.test(ip) || ipv6Pattern.test(ip);
}

/**
 * Create rate limit headers for response
 * Standard headers for rate limit communication
 */
export function createRateLimitHeaders(result: RateLimitResult): Record<string, string> {
  const headers: Record<string, string> = {
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(result.resetTime / 1000).toString(),
  };
  
  if (result.retryAfter !== undefined) {
    headers['Retry-After'] = result.retryAfter.toString();
  }
  
  return headers;
}
