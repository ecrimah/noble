# Quick Fix for API Endpoints

## Immediate Steps

### 1. Stop Everything
```powershell
# Press Ctrl+C to stop any running servers
# Close all terminal windows
```

### 2. Clean Start
```powershell
cd "C:\Users\abiga\Desktop\noble-services (1)"

# Make sure you're in the right directory
Get-Location

# Verify API files exist
Test-Path api\tay.ts
Test-Path api\contact.ts
```

### 3. Start Vercel Dev Properly
```powershell
npx vercel dev
```

**IMPORTANT**: Wait for this message:
```
✓ Ready in X seconds
```

You should see something like:
```
Local: http://localhost:3000
```

### 4. Test API Endpoints

Open a NEW terminal window (keep vercel dev running) and test:

```powershell
# Test 1: Simple test endpoint
Invoke-WebRequest -Uri "http://localhost:3000/api/test" -Method GET

# Test 2: Tay endpoint (requires GEMINI_API_KEY in .env.local)
$body = @{
    message = "Hello"
    sessionId = "test123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/tay" -Method POST -Body $body -ContentType "application/json"
```

### 5. Check Browser

1. Open http://localhost:3000
2. Open browser DevTools (F12)
3. Go to Network tab
4. Try using Tay chat
5. Check what URL it's trying to call

**Expected**: `http://localhost:3000/api/tay`
**If you see**: `http://172.20.10.3:3000/api/tay` or similar IP address, that's the problem!

### 6. Fix URL Issue

If the frontend is using an IP address instead of localhost, we need to ensure the fetch calls use relative URLs (which they should already be doing).

Check that your fetch calls look like:
```javascript
fetch('/api/tay', { ... })  // ✅ Correct - relative URL
```

NOT:
```javascript
fetch('http://172.20.10.3:3000/api/tay', { ... })  // ❌ Wrong - absolute URL
```

## Common Issues

### Issue: "API endpoint not found"
**Cause**: Not using `npx vercel dev` or server not fully started
**Fix**: 
1. Stop everything
2. Run `npx vercel dev`
3. Wait for "Ready" message
4. Try again

### Issue: Still getting 404
**Cause**: Port conflict or wrong port
**Fix**:
```powershell
# Use explicit port
npx vercel dev --listen 3000

# Or try different port
npx vercel dev --listen 3001
# Then access http://localhost:3001
```

### Issue: Contact form works but Tay doesn't
**Cause**: Missing GEMINI_API_KEY
**Fix**: Create `.env.local` with:
```env
GEMINI_API_KEY=your-key-here
```

## Verification Checklist

- [ ] `npx vercel dev` is running
- [ ] See "Ready" message in terminal
- [ ] Can access http://localhost:3000 in browser
- [ ] `/api/test` returns success (test in new terminal)
- [ ] `.env.local` exists with GEMINI_API_KEY
- [ ] Browser console shows no CORS errors
- [ ] Network tab shows requests to `/api/tay` (not IP address)

## Still Not Working?

Run this diagnostic:
```powershell
# Check if vercel dev is actually running
Get-Process | Where-Object {$_.ProcessName -like "*node*"}

# Check what's on port 3000
netstat -ano | findstr :3000

# Test API directly
curl http://localhost:3000/api/test
```

