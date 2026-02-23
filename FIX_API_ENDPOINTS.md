# Fix API Endpoints - Troubleshooting Guide

## Problem
API endpoints (`/api/tay` and `/api/contact`) return 404 errors even when running `npx vercel dev`.

## Solution Steps

### 1. Stop All Running Servers
Make sure to stop any running dev servers:
- Press `Ctrl+C` in all terminal windows
- Close any processes using port 3000

### 2. Clear Cache and Restart
```powershell
# Navigate to project directory
cd "C:\Users\abiga\Desktop\noble-services (1)"

# Clear node_modules and reinstall (optional but recommended)
Remove-Item -Recurse -Force node_modules
npm install

# Start Vercel dev server
npx vercel dev
```

### 3. Verify API Files Exist
The following files should exist:
- `api/tay.ts` ✅
- `api/contact.ts` ✅
- `api/test.ts` ✅ (test endpoint)

### 4. Test API Endpoints

Once `vercel dev` is running, test the endpoints:

**Test endpoint:**
```powershell
curl http://localhost:3000/api/test
```

**Tay endpoint:**
```powershell
curl -X POST http://localhost:3000/api/tay -H "Content-Type: application/json" -d '{\"message\": \"Hello\", \"sessionId\": \"test123\"}'
```

**Contact endpoint:**
```powershell
curl -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d '{\"name\": \"Test\", \"email\": \"test@test.com\", \"subject\": \"Test\", \"message\": \"Test message\"}'
```

### 5. Check Vercel Dev Output

When you run `npx vercel dev`, you should see:
```
Vercel CLI X.X.X
...
Ready! Available at http://localhost:3000
```

And it should list your API routes:
```
API Routes:
  /api/test
  /api/tay
  /api/contact
```

### 6. Verify Environment Variables

Create `.env.local` file in project root:
```env
GEMINI_API_KEY=your-gemini-api-key-here
RESEND_API_KEY=re_your-resend-api-key
RESEND_FROM=onboarding@resend.dev
CONTACT_EMAIL=nobservinc@gmail.com
```

### 7. Common Issues and Fixes

**Issue: Port already in use**
```powershell
# Use a different port
npx vercel dev --listen 3001
```

**Issue: API routes still not working**
- Make sure you're using `npx vercel dev` NOT `npm run dev`
- Check that `vercel.json` exists and is properly formatted
- Verify API files are in the `api/` directory (not `api/` subdirectory)

**Issue: 404 errors persist**
- Check browser console for exact error
- Verify the URL is `http://localhost:3000/api/tay` (not IP address)
- Try accessing `http://localhost:3000/api/test` first

### 8. Verify Configuration

Your `vercel.json` should include:
```json
{
  "functions": {
    "api/**/*.ts": {
      "runtime": "@vercel/node"
    }
  },
  "rewrites": [
    {
      "source": "/((?!api/).*)",
      "destination": "/index.html"
    }
  ]
}
```

### 9. Production Deployment

For production, make sure environment variables are set in Vercel Dashboard:
1. Go to your project settings
2. Navigate to Environment Variables
3. Add all required variables
4. Redeploy

## Still Not Working?

1. Check Vercel CLI version: `npx vercel --version`
2. Update Vercel CLI: `npm install -g vercel@latest`
3. Check for TypeScript errors: `npx tsc --noEmit`
4. Review Vercel dev logs for specific errors

