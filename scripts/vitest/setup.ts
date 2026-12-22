import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Set IS_REACT_ACT_ENVIRONMENT the way RTL does under Jest
// @ts-expect-error - IS_REACT_ACT_ENVIRONMENT is a global
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// Register React Testing Library's cleanup after each test
afterEach(() => {
  cleanup();
});
