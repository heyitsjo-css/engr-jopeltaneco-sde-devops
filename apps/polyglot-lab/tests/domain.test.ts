import { describe, expect, it } from 'vitest';
import { binarySearch, bubbleSortSteps, escapeHtml, graphTraversal, hashTableBuckets, languages } from '../src/domain';

describe('POLYGLOT LAB domain', () => {
  it('sorts through deterministic steps', () => {
    const steps = bubbleSortSteps([3, 1, 2]);
    expect(steps.at(-1)?.values).toEqual([1, 2, 3]);
  });

  it('returns visited midpoint values during binary search', () => {
    expect(binarySearch([2, 4, 7, 9, 12, 15], 12)).toEqual([7, 12]);
  });

  it('traverses a graph breadth-first', () => {
    expect(graphTraversal('A', { A: ['B', 'C'], B: ['D'], C: [], D: [] })).toEqual(['A', 'B', 'C', 'D']);
  });

  it('returns deterministic hash buckets', () => {
    expect(hashTableBuckets(['alpha', 'beta'], 8)).toEqual(hashTableBuckets(['alpha', 'beta'], 8));
  });

  it('documents Blood as pre-release research compiler', () => {
    const blood = languages.find((language) => language.name === 'Blood');
    expect(blood?.status).toContain('Pre-release');
    expect(blood?.execution).toBe('CODE WALKTHROUGH');
  });

  it('rejects resource-unbounded visualization inputs', () => {
    expect(() => bubbleSortSteps(Array.from({ length: 13 }, (_, index) => index))).toThrow();
  });

  it('escapes user-entered hash keys', () => {
    expect(escapeHtml('<svg/onload=alert(1)>')).not.toContain('<svg');
  });
});
