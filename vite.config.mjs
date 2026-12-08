import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

import { playwright } from '@vitest/browser-playwright';

import pkg from './package.json' with { type: 'json' };

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr()
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'lib/index.jsx'),
      formats: [ 'es' ]
    },
    rolldownOptions: {
      external: [
        ...Object.keys(pkg.dependencies),
        ...Object.keys(pkg.peerDependencies),
        '@camunda/design-system/icons',
        'react/jsx-runtime',
        'react/jsx-dev-runtime'
      ],
    },
    sourcemap: true,
  },

  // pre-bundle the modeler entry the integration specs bootstrap, so a cold run
  // does not optimize it mid-test and reload
  optimizeDeps: {
    include: [ 'camunda-bpmn-js/lib/camunda-cloud/Modeler' ]
  },
  test: {
    globals: true,
    browser: {
      enabled: true,
      provider: playwright(),

      // browsers must be installed via `npx playwright install <browser_name>`
      instances: [
        { browser: 'chromium' }
      ]
    }
  }
});
