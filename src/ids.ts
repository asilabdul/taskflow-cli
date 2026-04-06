import { randomBytes } from 'node:crypto';

export function shortId(): string {
  return randomBytes(3).toString('hex');
}
