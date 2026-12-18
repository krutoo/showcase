import { describe, test } from 'node:test';
import { expect } from '@std/expect';
import { setColorScheme } from '../set-color-scheme.ts';

describe('setColorScheme', () => {
  test('should works correctly', () => {
    const element = document.createElement('div');
    const unset = setColorScheme(element, 'dark', 'theme-dark');

    expect(element.getAttribute('data-color-scheme')).toBe('dark');
    expect(element.classList.contains('theme-dark')).toBe(true);

    unset();

    expect(element.getAttribute('data-color-scheme')).toBe(null);
    expect(element.classList.contains('theme-dark')).toBe(false);
  });

  test('should className add when missing', () => {
    const element = document.createElement('div');
    const unset = setColorScheme(element, 'dark');

    expect(element.getAttribute('data-color-scheme')).toBe('dark');
    expect(element.classList.length).toBe(0);

    unset();

    expect(element.getAttribute('data-color-scheme')).toBe(null);
    expect(element.classList.length).toBe(0);
  });
});
