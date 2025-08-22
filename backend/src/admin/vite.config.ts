import { mergeConfig, type UserConfig } from 'vite';

// Strapi v5 admin uses Vite. Some EE-only plugins like content-releases
// are imported conditionally. On some setups Vite still tries to resolve
// them, which breaks the admin with a blank page. We alias the path to
// a tiny empty shim so the import safely resolves to nothing.
export default (config: UserConfig) => {
  return mergeConfig(config, {
    resolve: {
      alias: {
        // keep any existing alias patterns you want
        '@': '/src',
        // Alias the EE plugin admin entry to an empty shim
        '@strapi/content-releases/strapi-admin': '/src/admin/shims/content-releases.empty.ts',
      },
    },
    optimizeDeps: {
      exclude: ['@strapi/content-releases/strapi-admin'],
    },
    build: {
      rollupOptions: {
        // As a safeguard, mark it external too (not strictly needed with alias)
        external: ['@strapi/content-releases/strapi-admin'],
      },
    },
  });
};
