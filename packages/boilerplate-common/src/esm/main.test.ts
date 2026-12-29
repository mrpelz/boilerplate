import { describe, expect, test } from '@jest/globals';
import sortPackageJson from 'sort-package-json';

import { sum } from '../main.js';

describe('module resolution', () => {
  test('resolves relative imports from parent directories', () => {
    expect(sum(1, 2)).toBe(3);
  });

  test('imports ESM-only dependencies', () => {
    // `name` always comes before `version` once sorted
    const sorted = sortPackageJson(
      Object.fromEntries([
        ['version', '1.0.0'],
        ['name', 'a'],
      ]),
    );

    expect(Object.keys(sorted)).toEqual(['name', 'version']);
  });
});
