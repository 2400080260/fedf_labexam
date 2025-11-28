import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to your GitHub Pages repo path so built assets load correctly
export default defineConfig({
  base: '/fedf_labexam/',
  plugins: [react()]
})
