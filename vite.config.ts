import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { weglotPlugin } from '@weglot/translate-react/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { WEGLOT_API_KEY } = loadEnv(mode, '.', '')
  return {
    plugins: [
      ...(WEGLOT_API_KEY && mode !== 'test' ? [weglotPlugin({ apiKey: WEGLOT_API_KEY, sourceRoot: 'src' })] : []),
      react(),
      tailwindcss(),
      cloudflare(),
    ],
    // Set VITE_BASE (e.g. /Estate/) for hosting under a sub-path such as GitHub Pages.
    base: process.env.VITE_BASE || '/',
    server: { port: 5179, strictPort: false },
  }
})
