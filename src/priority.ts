import type { Priority } from './types.js';

const rank: Record<Priority, number> = { high: 0, normal: 1, low: 2 };

export function parsePriority(value: string | undefined): Priority {
  if (!value) return 'normal';
  if (value === 'low' || value === 'normal' || value === 'high') return value;
  throw new Error(`priority must be low|normal|high, got ${value}`);
}

export function comparePriority(a: Priority | undefined, b: Priority | undefined): number {
  return rank[a ?? 'normal'] - rank[b ?? 'normal'];
}
