import { describe, expect, it } from 'vitest';
import { parseDue, isOverdue } from './dates.js';

describe('parseDue', () => {
  it('accepts iso dates', () => {
    expect(parseDue('2026-04-12')).toBe('2026-04-12');
  });
  it('rejects junk', () => {
    expect(() => parseDue('april 12')).toThrow();
  });
});

describe('isOverdue', () => {
  it('ignores done tasks', () => {
    expect(isOverdue('2000-01-01', 'done')).toBe(false);
  });
});
