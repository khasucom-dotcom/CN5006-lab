import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // any request starting with /api goes to the Express server on port 5000
      '/api': 'http://localhost:5000'
    }
  }
})
