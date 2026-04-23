import { describe, expect, it } from 'vitest';
import { parseTags } from './tags.js';
import { matchesQuery } from './search.js';

describe('parseTags', () => {
  it('splits and normalizes', () => {
    expect(parseTags('Home, Work')).toEqual(['home', 'work']);
  });
});

describe('matchesQuery', () => {
  it('matches title', () => {
    expect(matchesQuery({ id: '1', title: 'Buy milk', status: 'open', createdAt: '' }, 'milk')).toBe(true);
  });
});
