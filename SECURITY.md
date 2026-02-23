# Security Documentation

This document outlines the security measures implemented in the Noble Services website and important security considerations for deployment.

## Security Measures Implemented

### 1. Input Validation & Sanitization

- **Location**: `utils/security.ts`
- **Features**:
  - XSS prevention through HTML entity escaping
  - Email validation with RFC 5322 compliance
  - Phone number validation with length limits
  - Text input validation with configurable min/max lengths
  - Dangerous pattern detection (script tags, event handlers, etc.)
  - Form field whitelisting to prevent mass assignment

- **Usage**: All user inputs are validated and sanitized before processing or display.

### 2. Rate Limiting

- **Location**: `utils/rateLimiter.ts`
- **Features**:
  - Client-side rate limiting for forms and chat
  - Configurable limits per action type
  - Automatic cleanup of expired entries

- **Important**: Client-side rate limiting is for UX only. **Server-side rate limiting is required** for production security.

### 3. API Key Security

- **Status**: **CRITICAL - API keys removed from frontend**
- **Issue**: The Gemini API key was previously exposed in the frontend build
- **Solution**: 
  - API key references removed from `vite.config.ts`
  - AI chat feature disabled until backend proxy is implemented
  - **Action Required**: Implement a backend API endpoint to proxy AI requests

### 4. Security Headers

- **Location**: `index.html` and `vercel.json`
- **Headers Implemented**:
  - `X-Content-Type-Options: nosniff` - Prevents MIME type sniffing
  - `X-Frame-Options: DENY` - Prevents clickjacking
  - `X-XSS-Protection: 1; mode=block` - XSS protection
  - `Referrer-Policy: strict-origin-when-cross-origin` - Controls referrer information
  - `Permissions-Policy` - Restricts browser features
  - `Strict-Transport-Security` - Enforces HTTPS
  - `Content-Security-Policy` - Restricts resource loading

### 5. Error Message Sanitization

- **Location**: `utils/security.ts` - `sanitizeErrorMessage()`
- **Features**:
  - Generic error messages in production
  - Detailed errors only in development mode
  - Prevents information leakage

### 6. CORS Policy

- **Status**: Not applicable (static site)
- **Note**: If API endpoints are added, implement strict CORS policy

## Security Requirements for Production

### Critical Actions Required

1. **Backend API Proxy for AI Chat**
   - Create a server-side endpoint (e.g., `/api/chat`)
   - Store `GEMINI_API_KEY` in server-side environment variables only
   - Implement server-side rate limiting
   - Validate and sanitize all inputs server-side
   - Update `components/AIChatAssistant.tsx` to call backend endpoint

2. **Server-Side Rate Limiting**
   - Implement IP-based rate limiting
   - Use services like:
     - Vercel Edge Middleware
     - Cloudflare Rate Limiting
     - Custom backend middleware
   - Recommended limits:
     - Contact form: 5 submissions per hour per IP
     - Chat messages: 20 messages per minute per IP

3. **Environment Variables**
   - Never commit `.env` files
   - Use Vercel environment variables for secrets
   - Rotate API keys regularly
   - Use different keys for development and production

4. **HTTPS Enforcement**
   - Vercel automatically provides HTTPS
   - Ensure `Strict-Transport-Security` header is set (already configured)

5. **Content Security Policy (CSP)**
   - Current CSP allows:
     - Tailwind CDN (consider self-hosting)
     - ESM.sh for module loading
     - Google Fonts
   - **Recommendation**: Self-host Tailwind CSS to tighten CSP

### Security Best Practices

1. **Regular Security Audits**
   - Review dependencies for vulnerabilities: `npm audit`
   - Update dependencies regularly
   - Monitor security advisories

2. **Input Validation**
   - All user inputs must be validated server-side
   - Client-side validation is for UX only
   - Never trust client-side data

3. **Error Handling**
   - Never expose stack traces in production
   - Use generic error messages
   - Log detailed errors server-side only

4. **Dependency Management**
   - Keep dependencies up to date
   - Remove unused dependencies
   - Use `npm audit` regularly

5. **Monitoring**
   - Set up error tracking (e.g., Sentry)
   - Monitor for unusual traffic patterns
   - Set up alerts for security events

## Known Security Considerations

### Current Limitations

1. **Client-Side Rate Limiting**: Can be bypassed by determined attackers
   - **Mitigation**: Implement server-side rate limiting

2. **Static Site Architecture**: No server-side validation
   - **Mitigation**: Contact form uses `mailto:` links (client-side only)
   - **Recommendation**: Implement backend form handler with validation

3. **Third-Party CDNs**: Tailwind CSS and ESM.sh loaded from external sources
   - **Risk**: Supply chain attacks
   - **Mitigation**: Consider self-hosting or using Subresource Integrity (SRI)

### Future Enhancements

1. Implement backend API for form submissions
2. Add server-side rate limiting
3. Implement proper authentication if admin features are added
4. Add Subresource Integrity (SRI) for external scripts
5. Self-host Tailwind CSS to tighten CSP
6. Add security.txt file for responsible disclosure

## Reporting Security Issues

If you discover a security vulnerability, please:
1. Do not open a public issue
2. Contact the development team directly
3. Provide detailed information about the vulnerability
4. Allow reasonable time for the issue to be addressed before disclosure

## Compliance Notes

- This application handles minimal user data (contact form submissions)
- No authentication or user accounts currently
- No payment processing
- No sensitive data storage

If these features are added in the future, additional security measures will be required (encryption, secure storage, compliance with data protection regulations, etc.).

