import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/d62d12e1-287c-40b7-adc0-7ac953b9cd0f/preview/',
  plugins: [react()],
  server: {
    port: 5108,
    host: '0.0.0.0',
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5108,
    }
  }
})
