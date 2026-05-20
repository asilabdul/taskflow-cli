import { describe, expect, it } from 'vitest';
import { summarize } from './stats.js';

describe('summarize', () => {
  it('counts open and done', () => {
    const summary = summarize([
      { id: '1', title: 'a', status: 'open', createdAt: '' },
      { id: '2', title: 'b', status: 'done', createdAt: '' },
    ]);
    expect(summary.open).toBe(1);
    expect(summary.done).toBe(1);
  });
});
