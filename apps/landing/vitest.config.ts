/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// Astro's Vite config, so tests resolve `@/` and can render components with the Container API.
export default getViteConfig({
  test: {
    include: ['test/**/*.test.ts'],
    environment: 'node',
    // Tests pin the production origins, whatever a local .env says.
    env: {
      PUBLIC_SITE_URL: 'https://agentbrujula.com',
      PUBLIC_DASHBOARD_URL: 'https://app.agentbrujula.com',
    },
  },
});
