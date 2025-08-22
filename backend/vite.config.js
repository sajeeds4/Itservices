import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    exclude: ['@strapi/content-releases/strapi-admin']
  },
  build: {
    rollupOptions: {
      external: ['@strapi/content-releases/strapi-admin']
    }
  }
});
