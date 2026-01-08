import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url' // Importante para las rutas

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Configura el alias @ para que apunte a la carpeta src
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173, // Puerto por defecto de Vite// Cambia esto al puerto que desees
    strictPort: true // Si el puerto está ocupado, dará error en lugar de buscar otro
  }
})