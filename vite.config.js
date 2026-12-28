import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // `vite build --mode preview` makes a version that runs from any folder, using #page links and plain file names.
  base: mode === 'preview' ? './' : '/',
  build: mode === 'preview'
    ? { rollupOptions: { output: { entryFileNames: 'a/[name].js', chunkFileNames: 'a/[name].js', assetFileNames: 'a/[name][extname]' } } }
    : {},
}))
