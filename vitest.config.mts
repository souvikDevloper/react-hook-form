import * as fs from 'node:fs';
import * as path from 'node:path';
import { defineConfig } from 'vitest/config';

const __dirname = import.meta.dirname;

// Load the list of migrated test files
const migratedJsonPath = path.resolve(
  __dirname,
  'scripts/vitest/migrated.json',
);
const migratedJson = JSON.parse(
  fs.readFileSync(migratedJsonPath, 'utf-8'),
) as string[];

// Build include patterns based on migrated.json
const webIncludes: string[] = [];
const serverIncludes: string[] = [];

for (const migratedFile of migratedJson) {
  if (
    migratedFile.includes('.server.test.') ||
    migratedFile.includes('.server.spec.')
  ) {
    serverIncludes.push(migratedFile);
  }
  // Jest runs the server tests in both environments
  webIncludes.push(migratedFile);
}

// Helper function to build project configuration
function buildProject(
  name: string,
  environment: 'jsdom' | 'node',
  includes: string[],
  setupFiles?: string[],
) {
  return {
    test: {
      name,
      environment,
      ...(setupFiles && { setupFiles }),
      include:
        includes.length > 0 ? includes : ['**/__vitest_placeholder__/**'],
      globals: false,
      clearMocks: true,
      mockReset: true,
      restoreMocks: true,
      alias: {
        'react-hook-form': path.resolve(__dirname, './src'),
      },
    },
  };
}

// Configure projects based on migrated files
const projects = [
  buildProject('web', 'jsdom', webIncludes, [
    path.resolve(__dirname, 'scripts/vitest/setup.ts'),
  ]),
  buildProject('server', 'node', serverIncludes),
];

export default defineConfig({
  test: {
    projects,
    passWithNoTests: true,
  },
});
