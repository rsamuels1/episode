import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Deployed to https://rsamuels1.github.io/episode/ — assets must resolve
// under that subpath, so `base` has to match the repo name.
// https://vite.dev/config/
export default defineConfig({
  base: '/episode/',
  plugins: [react()],
})
