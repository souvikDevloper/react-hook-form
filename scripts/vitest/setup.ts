import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Set IS_REACT_ACT_ENVIRONMENT the way RTL does under Jest
// @ts-expect-error - IS_REACT_ACT_ENVIRONMENT is a global
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// waitFor only moves fake timers forward when it finds a global named jest
Object.assign(globalThis, {
  jest: { advanceTimersByTime: vi.advanceTimersByTime.bind(vi) },
});

// Register React Testing Library's cleanup after each test
afterEach(() => {
  cleanup();
});
