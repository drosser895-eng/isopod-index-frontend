// src/utils/helpers.ts

/**
 * Capitalizes the first letter of a string.
 * @param str The input string.
 * @returns The string with the first letter capitalized.
 */
export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Formats a string to be URL-friendly (slugifies it).
 * Converts to lowercase, replaces spaces with hyphens, and removes special characters.
 * @param str The input string.
 * @returns A URL-friendly string.
 */
export const slugify = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove all non-word chars
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove hyphens from start and end
};

/**
 * Generates a unique ID.
 * @returns A unique string ID.
 */
export const generateUniqueId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};
