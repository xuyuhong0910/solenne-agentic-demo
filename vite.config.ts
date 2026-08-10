import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base so dist/ works on GitHub Pages, Vercel, Surge, etc.
  base: '/solenne-agentic-demo/',
  plugins: [react(), tailwindcss()],
})
