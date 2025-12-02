import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'tests/',
        'playwright.config.js',
        'vitest.config.js',
        '*.config.js',
        'playwright-report/'
      ],
      include: ['**/*.js'],
      all: true,
      lines: 80,
      functions: 80,
      branches: 80,
      statements: 80
    },
    include: ['**/*.{test,spec}.js'],
    exclude: ['node_modules', 'tests/**']
  }
});
