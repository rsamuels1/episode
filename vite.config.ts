import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served at the root of the custom domain tv.dykedb.org, so assets resolve
// from '/'. If the custom domain is ever removed, this must go back to
// '/episode/' for project-subpath hosting on github.io.
// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
})
