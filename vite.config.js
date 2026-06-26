import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2018',
    cssCodeSplit: false,
  },
  ssr: {
    // vite-react-ssg: bundle fontsource css imports during prerender
    noExternal: ['@fontsource/dela-gothic-one', '@fontsource/zen-kaku-gothic-new'],
  },
})
