import { describe, expect, it } from 'vitest';

import { getPasswordRules, isPasswordValid } from '@/lib/validation';

describe('password validation', () => {
  it('requires min length, a letter, and a number', () => {
    expect(isPasswordValid('')).toBe(false);
    expect(isPasswordValid('aaaaaaaa')).toBe(false);
    expect(isPasswordValid('12345678')).toBe(false);
    expect(isPasswordValid('abc123')).toBe(false);
    expect(isPasswordValid('abc12345')).toBe(true);
  });

  it('returns rule breakdown', () => {
    expect(getPasswordRules('abc12345')).toEqual({
      minLength: true,
      hasLetter: true,
      hasNumber: true
    });
  });
});
