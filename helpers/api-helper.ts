import type { APIRequestContext } from '@playwright/test';

// Stub: saucedemo.com is a static SPA with no public API.
// This is scaffolded per the SA reference architecture (helpers/api-helper).
export async function getJson<T>(
  request: APIRequestContext,
  url: string,
): Promise<T> {
  const res = await request.get(url);
  if (!res.ok()) {
    throw new Error(`GET ${url} failed: ${res.status()}`);
  }
  return (await res.json()) as T;
}
