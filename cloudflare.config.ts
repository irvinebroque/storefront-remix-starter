import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'storefront-remix-starter',
    entrypoint: './build/worker.js',
    compatibilityDate: '2026-11-27',
    observability: {
      enabled: true,
    },
    env: {
      VENDURE_API_URL: bindings.text(
        'https://readonlydemo.vendure.io/shop-api',
      ),
    },
  },
});
