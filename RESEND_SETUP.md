# Resend Setup Guide

This guide will help you set up Resend for the contact form functionality.

## Overview

The contact form now uses a backend API endpoint (`/api/contact`) that sends emails using Resend. This provides better security, reliability, and user experience compared to SMTP-based solutions.

## Environment Variables

You need to set the following environment variables in your Vercel project:

### Required Variables

1. **RESEND_API_KEY** - Your Resend API key
   - Get your API key from: https://resend.com/api-keys
   - Example: `re_ZV8cqaZn_KaK38Xsv2KtQoF2qgGeSonbn`

2. **RESEND_FROM** - Email address to send from
   - **Important**: This email must be verified in your Resend account
   - Example: `onboarding@resend.dev` or `noreply@yourdomain.com`
   - To verify a domain: https://resend.com/domains

3. **CONTACT_EMAIL** - Email address to receive contact form submissions
   - Example: `nobservinc@gmail.com`
   - Can be any email address (doesn't need to be verified)

## Setting Up in Vercel

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable:
   - Click **Add New**
   - Enter the variable name (e.g., `RESEND_API_KEY`)
   - Enter the value
   - Select environments (Production, Preview, Development)
   - Click **Save**

## Resend Account Setup

### Step 1: Create a Resend Account
1. Go to https://resend.com
2. Sign up for a free account
3. Verify your email address

### Step 2: Get Your API Key
1. Go to https://resend.com/api-keys
2. Click **Create API Key**
3. Give it a name (e.g., "Noble Services Contact Form")
4. Copy the API key (starts with `re_`)
5. **Important**: Save it immediately - you won't be able to see it again!

### Step 3: Verify Your Domain (Optional but Recommended)
1. Go to https://resend.com/domains
2. Click **Add Domain**
3. Follow the DNS configuration instructions
4. Once verified, you can use emails from your domain (e.g., `noreply@yourdomain.com`)

### Step 4: Use Test Email (For Development)
- Resend provides a test email: `onboarding@resend.dev`
- You can use this for development without verifying a domain
- Note: Emails sent from this address will have a Resend footer

## Environment Variables Configuration

### Development/Testing
```env
RESEND_API_KEY=re_ZV8cqaZn_KaK38Xsv2KtQoF2qgGeSonbn
RESEND_FROM=onboarding@resend.dev
CONTACT_EMAIL=nobservinc@gmail.com
```

### Production (With Verified Domain)
```env
RESEND_API_KEY=re_your_production_api_key
RESEND_FROM=noreply@yourdomain.com
CONTACT_EMAIL=nobservinc@gmail.com
```

## Testing

### Local Testing

1. Create a `.env.local` file in the project root:
```env
RESEND_API_KEY=re_ZV8cqaZn_KaK38Xsv2KtQoF2qgGeSonbn
RESEND_FROM=onboarding@resend.dev
CONTACT_EMAIL=nobservinc@gmail.com
```

2. Install dependencies:
```bash
npm install
```

3. Run Vercel dev server:
```bash
npx vercel dev
```

4. Test the contact form at `http://localhost:3000/contact`

### Production Testing

1. Deploy to Vercel
2. Fill out the contact form on your live site
3. Check the recipient email inbox
4. Verify the email was received correctly

## Security Notes

✅ **Server-side validation**: All inputs are validated on the server
✅ **XSS protection**: All user inputs are sanitized
✅ **Rate limiting**: Should be implemented at platform level (Vercel Edge Middleware)
✅ **HTTPS only**: Vercel automatically provides HTTPS
✅ **No API keys in frontend**: All sensitive data is server-side only
✅ **API key security**: Resend API keys are stored securely in environment variables

## Troubleshooting

### "RESEND_API_KEY environment variable is not set"
- Check that the environment variable is set in Vercel
- Verify variable name is correct (case-sensitive)
- Ensure variables are set for the correct environment (Production/Preview/Development)
- For local testing, check your `.env.local` file

### "RESEND_FROM environment variable is not set"
- Make sure `RESEND_FROM` is set in your environment variables
- Verify the email address is correct

### "Resend API error: Unauthorized"
- Verify your API key is correct
- Check that the API key hasn't been revoked
- Ensure you're using the correct API key for your environment

### "Resend API error: Domain not found"
- The `from` email address must use a verified domain
- For development, use `onboarding@resend.dev`
- For production, verify your domain in Resend dashboard

### Emails not received
- Check spam/junk folder
- Verify `CONTACT_EMAIL` is correct
- Check Vercel function logs for errors
- Verify your Resend account has available credits
- Check Resend dashboard for delivery status

## Monitoring

### Vercel Function Logs
1. Go to Vercel dashboard
2. Navigate to your project
3. Click **Functions** tab
4. View logs for `/api/contact`

### Resend Dashboard
1. Go to https://resend.com/emails
2. View email delivery status
3. Check for any delivery errors
4. Monitor API usage and limits

## Resend Limits

- **Free tier**: 3,000 emails/month
- **Pro tier**: 50,000 emails/month
- Check current limits: https://resend.com/pricing

## Next Steps

- [ ] Create Resend account
- [ ] Get API key from Resend dashboard
- [ ] Set up environment variables in Vercel
- [ ] (Optional) Verify your domain in Resend
- [ ] Test the contact form locally
- [ ] Deploy and test in production
- [ ] Set up server-side rate limiting (Vercel Edge Middleware)
- [ ] Monitor email delivery in Resend dashboard

## Support

If you encounter issues:
1. Check Vercel function logs
2. Verify environment variables are set correctly
3. Check Resend dashboard for delivery status
4. Review Resend documentation: https://resend.com/docs
5. Check Resend API status: https://status.resend.com

