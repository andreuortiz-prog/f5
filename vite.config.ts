import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Expone la variable de entorno del entorno de construcción de Vercel
    // a tu código de frontend.
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY),
  },
});
