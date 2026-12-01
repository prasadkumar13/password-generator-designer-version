import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/password-generator-designer-version/',
  plugins: [react(), tailwindcss()],
})
