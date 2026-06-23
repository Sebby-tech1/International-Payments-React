import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'

export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      cert: fs.readFileSync('./localhost.pem'),
      key: fs.readFileSync('./localhost.key')
    }
  }
})
