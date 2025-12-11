import '@testing-library/jest-dom/vitest';
import { webcrypto } from 'node:crypto';

if (!globalThis.crypto) {
  // @ts-expect-error - allow assignment for test env polyfill
  globalThis.crypto = webcrypto;
}
