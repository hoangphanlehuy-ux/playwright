import { randomBytes, createHash } from 'node:crypto';

export function randomId(len = 8): string {
  return randomBytes(len).toString('hex');
}

export function sha256(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

export function mask(secret: string, visible = 2): string {
  if (secret.length <= visible) return '*'.repeat(secret.length);
  return secret.slice(0, visible) + '*'.repeat(secret.length - visible);
}
