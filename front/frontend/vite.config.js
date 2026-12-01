import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    // Ports fixes, choisis pour ne pas croiser Kaboo (3000/5173). strictPort :
    // si 5300 est pris, Vite échoue au lieu de basculer en silence sur 5301.
    port: 5300,
    strictPort: true,
    // Le front appelle /api sur sa propre origine et Vite relaie vers l'API.
    // Sans ça, 5300 et 3300 sont deux origines distinctes et le navigateur
    // refuse d'envoyer le cookie de session sur les requêtes.
    proxy: {
      '/api': {
        target: 'http://localhost:3300',
        changeOrigin: true,
      },
      // Servis par l'API, à la racine : on peut les ouvrir depuis le front en local.
      '/sitemap.xml': { target: 'http://localhost:3300', changeOrigin: true },
      '/robots.txt': { target: 'http://localhost:3300', changeOrigin: true },
    },
  },
})
