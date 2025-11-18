// src/test/helpers.test.ts
import { capitalizeFirstLetter, slugify, generateUniqueId } from '../utils/helpers';

describe('capitalizeFirstLetter', () => {
  test('capitalizes the first letter of a word', () => {
    expect(capitalizeFirstLetter('hello')).toBe('Hello');
  });

  test('returns an empty string for empty input', () => {
    expect(capitalizeFirstLetter('')).toBe('');
  });

  test('handles single letter input', () => {
    expect(capitalizeFirstLetter('a')).toBe('A');
  });

  test('handles already capitalized input', () => {
    expect(capitalizeFirstLetter('World')).toBe('World');
  });

  test('handles input with leading spaces', () => {
    expect(capitalizeFirstLetter('  test')).toBe('  test'); // Should not trim
  });
});

describe('slugify', () => {
  test('converts a string to a URL-friendly slug', () => {
    expect(slugify('Hello World')).toBe('hello-world');
    expect(slugify('Another Test String')).toBe('another-test-string');
    expect(slugify('  leading and trailing spaces  ')).toBe('leading-and-trailing-spaces');
    expect(slugify('String with!@#$%^&*()special characters')).toBe('string-with-special-characters');
    expect(slugify('Multiple   spaces')).toBe('multiple-spaces');
    expect(slugify('Hyphens-and_underscores')).toBe('hyphens-and-underscores');
  });

  test('returns an empty string for empty input', () => {
    expect(slugify('')).toBe('');
  });

  test('handles strings with only special characters', () => {
    expect(slugify('!@#$%')).toBe('');
  });
});

describe('generateUniqueId', () => {
  test('generates a string of length 7', () => {
    expect(generateUniqueId()).toHaveLength(7);
  });

  test('generates unique IDs', () => {
    const ids = new Set();
    for (let i = 0; i < 1000; i++) {
      ids.add(generateUniqueId());
    }
    expect(ids.size).toBe(1000);
  });
});
