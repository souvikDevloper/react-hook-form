import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useController } from '../useController';
import { useFieldArray } from '../useFieldArray';
import { useFormState } from '../useFormState';
import { useWatch } from '../useWatch';

describe('missing control', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([
    ['useController', () => useController({ name: 'test' })],
    ['useFieldArray', () => useFieldArray({ name: 'test' })],
    ['useFormState', () => useFormState()],
    ['useWatch', () => useWatch({ name: 'test' })],
  ])('throw when %s has no control or FormProvider', (_, hook) => {
    expect(() => renderHook(hook)).toThrow('Missing control');
  });
});
