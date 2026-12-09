import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Public assets are stored in the legacy project directory; Vite copies them to dist.
  publicDir: 'idia-projeto-github/assets',
})
