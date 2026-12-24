import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1800,
    ...(mode === 'portatil'
      ? {
          write: false,
          assetsInlineLimit: 10000000,
          rollupOptions: { output: { inlineDynamicImports: true } },
        }
      : {}),
  },
}))
