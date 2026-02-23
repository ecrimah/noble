# Tay AI Assistant - Implementation Summary

## Overview

Tay is the official AI assistant for Noble Services Inc., built as a production feature for nobleservices64.com. It provides intelligent customer support while maintaining strict safety and security protocols.

## Architecture

### Backend (`/api/tay`)
- **Location**: `api/tay.ts`
- **Technology**: Vercel serverless function with Google Gemini AI
- **Security Features**:
  - Server-side API key handling (no keys in frontend)
  - Input validation and sanitization
  - Rate limiting (30 requests per session per minute)
  - Safety filters to prevent dangerous content
  - Session-based request tracking

### Frontend (`TayChat` Component)
- **Location**: `components/TayChat.tsx`
- **Features**:
  - Floating chat button (bottom-right corner)
  - Expandable chat window
  - Message history per session
  - Loading and error states
  - Lead collection form (integrates with `/api/contact`)
  - Responsive design matching site theme

## System Prompt

Tay uses a strict system prompt that:
- ✅ Allows questions about Noble Services Inc., its services, operations, and contact info
- ❌ Prevents technical instructions, explosives handling details, safety procedures, pricing, or legal advice
- ❌ Prevents guessing or inventing information

## Knowledge Context

Static knowledge injected into every request:
- Drill & Blast Management
- Explosives Supply & Handling
- Explosives Training & Certification
- Mining & Quarry Operations
- Mining Infrastructure & Equipment Rental
- Mining Rights & Project Development
- Industrial Plant & Process Services
- Agency & International Representation
- Contract Bidding & Technical Representation

## Safety Filters

The system automatically detects and blocks:
- Step-by-step instructions
- "How to" procedures
- Measurements or operational details
- Technical procedures related to explosives/blasting

When unsafe content is detected, Tay responds with:
> "For safety and regulatory reasons, this information can only be discussed directly with our qualified team. Please contact Noble Services."

## Lead Collection

Tay automatically detects lead intent when users express interest in:
- "I want your services"
- "How do I start a project?"
- "Can someone contact me?"
- "I'm interested in..."
- "Quote" or "pricing"

When detected, a lead form appears with fields:
- Name
- Email
- Message

Submissions are sent to `/api/contact` (existing endpoint) for processing.

## Security Measures

1. **Rate Limiting**: 30 requests per session per minute (server-side)
2. **Input Validation**: All inputs validated and sanitized
3. **XSS Prevention**: All user input sanitized before display
4. **No API Keys in Frontend**: All AI calls made server-side
5. **HTTPS Only**: Enforced by Vercel
6. **Error Handling**: Generic error messages prevent information leakage

## Environment Variables

Required for production:

```env
GEMINI_API_KEY=your-gemini-api-key
RESEND_API_KEY=re_your-resend-api-key
RESEND_FROM=onboarding@resend.dev
CONTACT_EMAIL=nobservinc@gmail.com
```

## Deployment

1. Set environment variables in Vercel Dashboard
2. Deploy to Vercel (automatic on git push)
3. Tay will be available on all pages via the Layout component

## Testing

### Local Development
```bash
# Install dependencies
npm install

# Set up .env.local with your keys
# Run with Vercel CLI
npx vercel dev
```

### Test API Endpoint
```bash
curl -X POST http://localhost:3000/api/tay \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What services do you offer?",
    "sessionId": "test_session_123"
  }'
```

## Design

Tay matches the Noble Services design system:
- **Colors**: brand-white, brand-gold, brand-navy
- **Typography**: Inter font family
- **Styling**: Clean, professional, matches site aesthetic
- **Animations**: Smooth fade-in and pulse effects

## Integration

Tay is integrated into the main Layout component, making it available on all pages:
- Home
- About
- Services
- Projects
- Contact
- All other pages

## Behavior

- **Conservative**: Tay errs on the side of caution
- **Professional**: Formal, calm, clear tone
- **Helpful**: Directs users to contact the team when needed
- **Safe**: Never provides dangerous or technical instructions

## Maintenance

- System prompt can be updated in `api/tay.ts`
- Knowledge context can be updated in `api/tay.ts`
- Safety filters can be adjusted in `api/tay.ts`
- UI styling can be modified in `components/TayChat.tsx`

## Notes

- Tay does NOT browse the web
- Tay does NOT access external data sources
- Tay uses only the static knowledge context provided
- All responses are filtered for safety before being sent to users

