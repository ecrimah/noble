<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1OhkTKuKM1RdUSndTmbfq4KwP6Z08BGy7

## Run Locally

**Prerequisites:**  Node.js

### For Full Stack Development (Recommended)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Vercel CLI (if not already installed):
   ```bash
   npm install -g vercel
   ```

3. Create `.env.local` file with your environment variables:
   ```env
   GEMINI_API_KEY=your-gemini-api-key
   RESEND_API_KEY=re_your-resend-api-key
   RESEND_FROM=onboarding@resend.dev
   CONTACT_EMAIL=nobservinc@gmail.com
   ```

4. Run the app with Vercel CLI (this runs both frontend and API endpoints):
   ```bash
   vercel dev
   ```

   **Important**: Use `vercel dev` instead of `npm run dev` to enable API endpoints (`/api/tay` and `/api/contact`).

### Frontend Only Development

If you only need to work on frontend components (without API testing):

```bash
npm run dev
```

**Note**: API endpoints will not work with `npm run dev`. Use `vercel dev` for full stack development.

See [DEVELOPMENT.md](DEVELOPMENT.md) for detailed development guide.
