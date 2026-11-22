import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  /* Configuración */
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  i18n: {
    locales: ['es', 'en', 'cs'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()]
  },
  server: {
    host: '0.0.0.0',
    port: 4321,
  },
});