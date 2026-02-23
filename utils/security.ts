/**
 * Security utilities for input validation, sanitization, and XSS prevention
 * 
 * SECURITY NOTE: Client-side validation is for UX only.
 * All authoritative validation must be performed server-side.
 */

/**
 * Sanitizes a string to prevent XSS attacks by escaping HTML entities
 * @param input - The input string to sanitize
 * @returns Sanitized string safe for display in HTML
 */
export function sanitizeString(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }
  
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  };
  
  return input.replace(/[&<>"'/]/g, (char) => map[char] || char);
}

/**
 * Validates and sanitizes email address
 * @param email - Email address to validate
 * @returns Sanitized email or null if invalid
 */
export function validateEmail(email: string): string | null {
  if (!email || typeof email !== 'string') {
    return null;
  }
  
  // Length limit to prevent DoS
  if (email.length > 254) {
    return null;
  }
  
  // Basic email regex (RFC 5322 simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return null;
  }
  
  // Sanitize but preserve email format
  return email.toLowerCase().trim();
}

/**
 * Validates and sanitizes phone number
 * @param phone - Phone number to validate
 * @returns Sanitized phone or null if invalid
 */
export function validatePhone(phone: string): string | null {
  if (!phone || typeof phone !== 'string') {
    return null;
  }
  
  // Remove all non-digit characters except +, -, spaces, and parentheses
  const cleaned = phone.replace(/[^\d+\-() ]/g, '');
  
  // Length limits
  if (cleaned.length < 7 || cleaned.length > 20) {
    return null;
  }
  
  return cleaned.trim();
}

/**
 * Validates and sanitizes text input with length limits
 * @param input - Text to validate
 * @param maxLength - Maximum allowed length
 * @param minLength - Minimum required length (default: 1)
 * @returns Sanitized text or null if invalid
 */
export function validateText(input: string, maxLength: number, minLength: number = 1): string | null {
  if (typeof input !== 'string') {
    return null;
  }
  
  const trimmed = input.trim();
  
  if (trimmed.length < minLength || trimmed.length > maxLength) {
    return null;
  }
  
  // Sanitize to prevent XSS
  return sanitizeString(trimmed);
}

/**
 * Validates form data structure to prevent mass assignment
 * @param data - Form data object
 * @param allowedFields - Array of allowed field names
 * @returns Validated object with only allowed fields
 */
export function validateFormFields<T extends Record<string, any>>(
  data: T,
  allowedFields: (keyof T)[]
): Partial<T> {
  const validated: Partial<T> = {};
  
  for (const field of allowedFields) {
    if (field in data && data[field] !== undefined) {
      validated[field] = data[field];
    }
  }
  
  return validated;
}

/**
 * Validates that input contains only safe characters (alphanumeric, spaces, basic punctuation)
 * @param input - Input to validate
 * @returns True if input is safe
 */
export function isSafeText(input: string): boolean {
  if (typeof input !== 'string') {
    return false;
  }
  
  // Allow alphanumeric, spaces, and basic punctuation
  // Reject script tags, HTML entities, and suspicious patterns
  const dangerousPatterns = [
    /<script/i,
    /javascript:/i,
    /on\w+\s*=/i, // Event handlers like onclick=
    /&#x?[0-9a-f]+;/i, // HTML entities
    /data:text\/html/i,
  ];
  
  return !dangerousPatterns.some(pattern => pattern.test(input));
}

/**
 * Sanitizes error message to prevent information leakage
 * @param error - Error object or message
 * @param isProduction - Whether we're in production mode
 * @returns Safe error message for display
 */
export function sanitizeErrorMessage(error: unknown, isProduction: boolean = true): string {
  if (isProduction) {
    // In production, return generic error message
    return 'An error occurred. Please try again later or contact support.';
  }
  
  // In development, allow more details but still sanitize
  if (error instanceof Error) {
    return sanitizeString(error.message);
  }
  
  if (typeof error === 'string') {
    return sanitizeString(error);
  }
  
  return 'An unexpected error occurred.';
}

/**
 * Validates URL to prevent open redirect vulnerabilities
 * @param url - URL to validate
 * @param allowedDomains - Array of allowed domain names
 * @returns True if URL is safe
 */
export function validateUrl(url: string, allowedDomains: string[]): boolean {
  try {
    const urlObj = new URL(url);
    
    // Only allow http and https
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return false;
    }
    
    // Check if domain is in allowed list
    if (allowedDomains.length > 0) {
      return allowedDomains.some(domain => 
        urlObj.hostname === domain || urlObj.hostname.endsWith(`.${domain}`)
      );
    }
    
    return true;
  } catch {
    return false;
  }
}

