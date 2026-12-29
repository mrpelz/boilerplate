/** @type {import('ts-jest').JestConfigWithTsJest} */
export default {
  moduleNameMapper: {
    '^(\\.{1,2}/.+)\\.m?js$': '$1',
  },
  passWithNoTests: true,
  preset: 'ts-jest/presets/js-with-ts-esm',
  roots: ['src'],
  testEnvironment: 'node',
};
