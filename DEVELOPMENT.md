# Development Guide

## Local Development Setup

### Option 1: Using Vercel CLI (Recommended for API Testing)

Vercel CLI allows you to run serverless functions locally, which is required for testing API endpoints like `/api/tay` and `/api/contact`.

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Link your project** (optional, for first time):
   ```bash
   vercel link
   ```

4. **Run development server**:
   ```bash
   vercel dev
   ```

   This will:
   - Start the Vite dev server for frontend
   - Start serverless function runtime for API endpoints
   - Make `/api/tay` and `/api/contact` available locally

5. **Access the app**:
   - Frontend: http://localhost:3000
   - API endpoints: http://localhost:3000/api/tay, http://localhost:3000/api/contact

### Option 2: Using Vite Dev Server (Frontend Only)

If you only need to work on frontend components (without API testing):

1. **Run Vite dev server**:
   ```bash
   npm run dev
   ```

2. **Note**: API endpoints (`/api/*`) will not work with `npm run dev`. You'll see 404 errors when trying to use Tay or the contact form.

3. **For API testing**, use Option 1 (Vercel CLI) instead.

## Environment Variables

Create a `.env.local` file in the project root:

```env
# Gemini API Key (for Tay AI Assistant)
GEMINI_API_KEY=your-gemini-api-key

# Resend Configuration (for contact form)
RESEND_API_KEY=re_your-resend-api-key
RESEND_FROM=onboarding@resend.dev
CONTACT_EMAIL=nobservinc@gmail.com
```

**Important**: 
- Never commit `.env.local` to version control
- For production, set these in Vercel Dashboard → Settings → Environment Variables

## Troubleshooting

### API Endpoints Return 404

**Problem**: `/api/tay` or `/api/contact` returns 404 when using `npm run dev`

**Solution**: Use `vercel dev` instead of `npm run dev`. Vite dev server doesn't run serverless functions.

### Tay AI Assistant Not Working

1. **Check environment variable**:
   - Ensure `GEMINI_API_KEY` is set in `.env.local` (local) or Vercel environment variables (production)

2. **Check API endpoint**:
   - Use `vercel dev` for local development
   - Check browser console for errors
   - Check Vercel function logs

3. **Test API directly**:
   ```bash
   curl -X POST http://localhost:3000/api/tay \
     -H "Content-Type: application/json" \
     -d '{"message": "Hello", "sessionId": "test123"}'
   ```

### Contact Form Not Working

1. **Check Resend configuration**:
   - Verify `RESEND_API_KEY`, `RESEND_FROM`, and `CONTACT_EMAIL` are set
   - Ensure `RESEND_FROM` is a verified domain in Resend
   - For development, use `onboarding@resend.dev` as `RESEND_FROM`

2. **Check API endpoint**:
   - Use `vercel dev` for local development
   - Check Vercel function logs for errors
   - Review [RESEND_SETUP.md](RESEND_SETUP.md) for detailed setup instructions

## Production Deployment

1. **Set environment variables in Vercel**:
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add all required variables (see Environment Variables section above)

2. **Deploy**:
   - Push to your Git repository
   - Vercel will automatically deploy
   - Or use `vercel --prod` from CLI

3. **Verify**:
   - Test Tay AI assistant on live site
   - Test contact form on live site
   - Check Vercel function logs for any errors

## Project Structure

```
├── api/                 # Serverless API functions (Vercel)
│   ├── tay.ts          # Tay AI assistant endpoint
│   └── contact.ts       # Contact form endpoint
├── components/          # React components
├── pages/              # Page components
├── utils/              # Utility functions
└── vercel.json         # Vercel configuration
```

## Commands

- `npm run dev` - Run Vite dev server (frontend only, no API)
- `vercel dev` - Run full stack with API endpoints (recommended)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `vercel` - Deploy to Vercel preview
- `vercel --prod` - Deploy to production

