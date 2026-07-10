import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function readJson<T>(relativePath: string): T {
  const abs = resolve(process.cwd(), relativePath);
  return JSON.parse(readFileSync(abs, 'utf-8')) as T;
}
