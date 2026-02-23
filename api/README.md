# API Endpoints

This directory contains serverless API functions for Vercel deployment.

## Tay AI Assistant Endpoint

**Path**: `/api/tay`  
**Method**: `POST`  
**Content-Type**: `application/json`

### Request Body

```json
{
  "message": "What services do you offer?",
  "sessionId": "tay_1234567890_abc123"
}
```

### Response

**Success (200)**:
```json
{
  "success": true,
  "message": "Noble Services Inc. provides Drill & Blast Management, Explosives Supply & Handling, and more..."
}
```

**Validation Error (400)**:
```json
{
  "success": false,
  "error": "Message must be between 1 and 2000 characters"
}
```

**Rate Limit (429)**:
```json
{
  "success": false,
  "error": "Too many requests. Please wait 60 seconds before trying again."
}
```

**Server Error (500)**:
```json
{
  "success": false,
  "error": "I apologize, I encountered a technical issue. Please try rephrasing your request or contact our team directly."
}
```

## Contact Form Endpoint

**Path**: `/api/contact`  
**Method**: `POST`  
**Content-Type**: `application/json`

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Service Quote",
  "message": "I would like to inquire about your services."
}
```

### Response

**Success (200)**:
```json
{
  "success": true,
  "message": "Your message has been sent successfully. We will get back to you soon.",
  "messageId": "message-id-from-resend"
}
```

**Validation Error (400)**:
```json
{
  "success": false,
  "error": "Validation failed",
  "errors": {
    "email": "Please provide a valid email address.",
    "message": "Message must be between 10 and 5000 characters."
  }
}
```

**Server Error (500)**:
```json
{
  "success": false,
  "error": "An error occurred while sending your message. Please try again later or contact us directly."
}
```

## Environment Variables

### Tay AI Assistant
- `GEMINI_API_KEY` - Google Gemini API key (server-side only)

### Contact Form
- `RESEND_API_KEY` - Resend API key (e.g., re_ZV8cqaZn...)
- `RESEND_FROM` - Email address to send from (must be verified in Resend)
- `CONTACT_EMAIL` - Email address to receive contact form submissions

## Security Features

- ✅ Server-side input validation
- ✅ XSS protection via sanitization
- ✅ Field whitelisting to prevent mass assignment
- ✅ Length limits enforced
- ✅ Email format validation
- ✅ Phone number validation
- ✅ Generic error messages (no information leakage)
- ✅ HTTPS-only (enforced by Vercel)
- ✅ API keys stored server-side only

## Rate Limiting

**Note**: Server-side rate limiting should be implemented using:
- Vercel Edge Middleware
- Cloudflare Rate Limiting
- Or custom backend middleware

Client-side rate limiting is implemented but can be bypassed.

## Testing Locally

1. Install dependencies: `npm install`
2. Create `.env.local` file with your credentials:
   ```env
   GEMINI_API_KEY=your-gemini-api-key
   RESEND_API_KEY=re_your-resend-api-key
   RESEND_FROM=onboarding@resend.dev
   CONTACT_EMAIL=nobservinc@gmail.com
   ```
3. Run Vercel dev server: `npx vercel dev`
4. Test the endpoints using curl or Postman

### Test Tay AI Assistant
```bash
curl -X POST http://localhost:3000/api/tay \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What services do you offer?",
    "sessionId": "test_session_123"
  }'
```

### Test Contact Form
```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message."
  }'
```

