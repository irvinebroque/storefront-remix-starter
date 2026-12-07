import { defineWranglerConfig } from 'wrangler/experimental-config';

export default defineWranglerConfig({
  assetsDirectory: './public',
  types: {
    generate: false,
  },
  build: {
    command: 'npm run build:workers',
  },
});
