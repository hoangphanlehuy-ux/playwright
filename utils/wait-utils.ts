import type { Locator } from '@playwright/test';

export async function waitForVisible(locator: Locator, timeout = 5_000): Promise<void> {
  await locator.waitFor({ state: 'visible', timeout });
}

export async function retry<T>(
  fn: () => Promise<T>,
  attempts = 3,
  delayMs = 500,
): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw lastError;
}
