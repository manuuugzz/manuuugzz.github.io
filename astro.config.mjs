// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Web estática para GitHub Pages (repo de usuario: se publica en la raíz, sin `base`).
export default defineConfig({
  site: 'https://manuuugzz.github.io',
  integrations: [react()],
  vite: {
    // Sin esto, en desarrollo las islas de React pueden fallar al hidratar (dependencias sin preempaquetar).
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
    },
  },
});
