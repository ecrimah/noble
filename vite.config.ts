import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    // SECURITY: API keys removed from frontend build
    // All API keys must be stored server-side only
    // Frontend should communicate with backend endpoints that handle API calls
    const env = loadEnv(mode, '.', '');
    return {
      base: "/",
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // SECURITY: Removed API key definitions - never expose secrets in frontend
      // define: {
      //   'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      //   'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      // },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        outDir: 'dist',
        assetsDir: 'assets',
        sourcemap: false // Security: Disable source maps in production to prevent source code exposure
        // Note: @google/genai is in dependencies for backend use only (api/tay.ts)
        // It will NOT be bundled in the frontend since it's never imported in frontend code
        // Vite only bundles code imported from entry points, and api/ folder is handled separately by Vercel
      }
    };
});
