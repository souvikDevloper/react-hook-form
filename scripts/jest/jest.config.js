/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');

// Load the list of migrated test files
const migratedJsonPath = path.resolve(__dirname, '../vitest/migrated.json');
const migratedJson = fs.existsSync(migratedJsonPath)
  ? JSON.parse(fs.readFileSync(migratedJsonPath, 'utf-8'))
  : [];

// Escape regex special characters in a string
function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\\\]/g, '\\$&');
}

// Build testPathIgnorePatterns for migrated files
const migratedIgnorePatterns = migratedJson.map((file) => {
  // Escape special characters and match the whole path
  const escaped = escapeRegExp(file);
  return `^/${escaped}$`;
});

const jestDefaultConfig = {
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
  rootDir: '.',
  roots: ['<rootDir>/src'],
  transformIgnorePatterns: ['[/\\\\]node_modules[/\\\\].+\\.(js|jsx)$'],
  moduleNameMapper: { '^react-hook-form$': '<rootDir>/src' },
};

const web = {
  ...jestDefaultConfig,
  displayName: {
    name: 'Web',
    color: 'cyan',
  },
  testMatch: ['**/__tests__/**/*.(spec|test).ts?(x)'],
  testPathIgnorePatterns: migratedIgnorePatterns,
  transform: {
    '^.+\\.tsx?$': '@swc/jest',
  },
  setupFilesAfterEnv: ['<rootDir>/scripts/jest/setup.ts'],
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: {
    customExportConditions: [''],
  },
};

const server = {
  ...jestDefaultConfig,
  displayName: {
    name: 'Server',
    color: 'blue',
  },
  testMatch: ['**/+([a-zA-Z]).server.(spec|test).ts?(x)'],
  testPathIgnorePatterns: migratedIgnorePatterns,
  transform: {
    '^.+\\.tsx?$': '@swc/jest',
  },
  testEnvironment: 'node',
};

const getProjects = () => {
  const testEnv = process.env.TEST_ENV;
  if (!testEnv) {
    return [web, server];
  }

  switch (testEnv) {
    case 'web':
      return [web];
    case 'server':
      return [server];
  }
};

module.exports = {
  rootDir: '../..',
  collectCoverageFrom: [
    '**/**/*.{ts,tsx}',
    '!**/**/*.test.{ts,tsx}',
    '!**/src/types/**',
    '!**/node_modules/**',
    '!**/dist/**',
    '!**/__tests__/**',
    '!**/__typetest__/**',
  ],
  projects: getProjects(),
};
