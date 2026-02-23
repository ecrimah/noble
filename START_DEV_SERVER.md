# How to Start Dev Server Correctly

## Step-by-Step Instructions

### 1. Open PowerShell in Project Directory
```powershell
cd "C:\Users\abiga\Desktop\noble-services (1)"
```

### 2. Stop Any Running Servers
- Look for any terminal windows running `npm run dev` or `vercel dev`
- Press `Ctrl+C` in each one
- Close them

### 3. Verify Files Exist
```powershell
# Check API files
Test-Path api\tay.ts
Test-Path api\contact.ts
Test-Path api\test.ts

# All should return True
```

### 4. Create .env.local (if not exists)
```powershell
# Create file with your API keys
@"
GEMINI_API_KEY=your-gemini-api-key-here
RESEND_API_KEY=re_your-resend-api-key
RESEND_FROM=onboarding@resend.dev
CONTACT_EMAIL=nobservinc@gmail.com
"@ | Out-File -FilePath .env.local -Encoding utf8
```

### 5. Start Vercel Dev Server
```powershell
npx vercel dev
```

**What to look for:**
```
Vercel CLI X.X.X
...
✓ Ready in X seconds

Local: http://localhost:3000
```

**IMPORTANT**: Wait until you see "Ready" message!

### 6. Test in Browser

1. Open http://localhost:3000
2. Open DevTools (F12) → Network tab
3. Try using Tay chat
4. Check Network tab - you should see:
   - Request to `http://localhost:3000/api/tay`
   - Status: 200 (if GEMINI_API_KEY is set) or 500 (if missing)

### 7. Test API Directly (Optional)

Open a NEW PowerShell window and run:
```powershell
# Test endpoint
Invoke-RestMethod -Uri "http://localhost:3000/api/test" -Method GET

# Should return: {"success":true,"message":"API endpoint is working!","timestamp":"..."}
```

## Troubleshooting

### If you see "API endpoint not found":
1. Make sure you're using `npx vercel dev` (NOT `npm run dev`)
2. Wait for "Ready" message before testing
3. Check that `vercel.json` exists and has the functions configuration
4. Try restarting: Stop server (Ctrl+C) and run `npx vercel dev` again

### If you see connection errors:
1. Check that server is actually running
2. Verify you're accessing `http://localhost:3000` (not IP address)
3. Check firewall isn't blocking port 3000

### If Tay works but contact form doesn't:
- Check RESEND_API_KEY is set in `.env.local`
- Check RESEND_FROM and CONTACT_EMAIL are set

### If contact form works but Tay doesn't:
- Check GEMINI_API_KEY is set in `.env.local`
- Check the key is valid

## Quick Test Commands

```powershell
# Test 1: Check if server is running
Invoke-RestMethod -Uri "http://localhost:3000/api/test"

# Test 2: Check Tay endpoint (will fail without API key, but should not be 404)
$body = '{"message":"test","sessionId":"test123"}'
Invoke-RestMethod -Uri "http://localhost:3000/api/tay" -Method POST -Body $body -ContentType "application/json"
```

## Expected Behavior

✅ **Working correctly:**
- Server shows "Ready" message
- Browser can access http://localhost:3000
- `/api/test` returns success
- `/api/tay` returns 200 (with API key) or 500 (without API key), NOT 404
- `/api/contact` returns 200 (with Resend key) or 500 (without key), NOT 404

❌ **Not working:**
- Getting 404 errors on API endpoints
- "API endpoint not found" message
- Connection refused errors

## Still Having Issues?

1. Check Vercel CLI version: `npx vercel --version`
2. Update if needed: `npm install -g vercel@latest`
3. Check for TypeScript errors: `npx tsc --noEmit`
4. Review terminal output for specific error messages

