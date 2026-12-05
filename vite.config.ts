import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Build en chemins relatifs : le site fonctionne aussi bien à la racine
  // (daisyaccessories.pages.dev) que dans un sous-dossier (GitHub Pages).
  base: command === 'build' ? './' : '/',
  plugins: [react(), tailwindcss()],
}))
