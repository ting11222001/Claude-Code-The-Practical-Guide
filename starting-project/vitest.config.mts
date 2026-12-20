import { fileURLToPath } from 'node:url';
import { configDefaults, defineConfig } from 'vitest/config';

// Run with `bun run test`: lib/db.ts needs the Bun runtime for `bun:sqlite`.
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('.', import.meta.url)).replace(/[\\/]$/, '') },
  },
  test: {
    mockReset: true, // vi.fn(impl) goes back to `impl` before each test
    exclude: [...configDefaults.exclude, '.next/**'],
    env: {
      DATABASE_PATH: ':memory:',
      BETTER_AUTH_SECRET: 'test-only-secret-not-used-anywhere-else',
      BETTER_AUTH_URL: 'http://localhost:3000',
    },
    setupFiles: ['./test/next-mocks.ts'],
    projects: [
      { test: { name: 'server', environment: 'node', include: ['**/*.test.ts'] } },
      {
        test: {
          name: 'ui',
          environment: 'happy-dom',
          include: ['**/*.test.tsx'],
          setupFiles: ['./test/setup-ui.ts'], // added to the shared one
        },
      },
    ],
  },
});
