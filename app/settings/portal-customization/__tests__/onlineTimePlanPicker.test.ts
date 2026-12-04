import { describe, expect, it } from 'vitest';
import { toggleId } from '../OnlineTimePlanPicker';

describe('online time plan picker', () => {
  it('adds and removes plan ids, sorted and without duplicates', () => {
    expect(toggleId([], 5, true)).toEqual([5]);
    expect(toggleId([7, 5], 3, true)).toEqual([3, 5, 7]);
    expect(toggleId([5], 5, true)).toEqual([5]);
    expect(toggleId([3, 5], 3, false)).toEqual([5]);
  });
});
