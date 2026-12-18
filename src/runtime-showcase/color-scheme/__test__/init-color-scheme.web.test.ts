import { afterEach, beforeEach, describe, mock, test } from 'node:test';
import { MediaQueryListMock } from '@krutoo/utils/testing';
import { expect } from '@std/expect';
import { initColorScheme } from '../init-color-scheme.ts';

export class MemoryStorage implements Storage {
  protected entries: Map<string, string>;

  constructor() {
    this.entries = new Map();
  }

  get length(): number {
    return this.entries.size;
  }

  clear(): void {
    this.entries.clear();
  }

  getItem(key: string): string | null {
    return this.entries.get(String(key)) ?? null;
  }

  key(index: number): string | null {
    if (index < 0 || index >= this.entries.size) {
      return null;
    }

    return Array.from(this.entries.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.entries.delete(String(key));
  }

  setItem(key: string, value: string): void {
    this.entries.set(String(key), String(value));
  }
}

class MediaQueryListPool {
  protected defaults: Map<string, boolean>;
  protected map: Map<string, MediaQueryListMock[]>;

  constructor() {
    this.map = new Map();
    this.defaults = new Map();
  }

  setDefault(query: string, matches: boolean) {
    this.defaults.set(query, matches);
  }

  create(query: string) {
    const mql = new MediaQueryListMock(query);

    mql.simulateChange({
      matches: this.defaults.get(query) ?? false,
    });

    if (this.map.has(query)) {
      this.map.set(query, [mql]);
    } else {
      this.map.get(query)?.push(mql);
    }

    return mql;
  }

  simulateChange(entries: Array<{ query: string; matches: boolean }>) {
    for (const { query, matches } of entries) {
      const list = this.map.get(query);

      if (!list) {
        continue;
      }

      for (const item of list) {
        item.simulateChange({ matches });
      }
    }
  }

  reset() {
    this.defaults.clear();
    this.map.clear();
  }
}

describe('initColorScheme', () => {
  const mqlPool = new MediaQueryListPool();
  const storage = new MemoryStorage();

  let storageMock: ReturnType<typeof mock.getter>;
  let matchMediaMock: ReturnType<typeof mock.property<typeof window, 'matchMedia'>>;

  beforeEach(() => {
    storageMock = mock.getter(window, 'localStorage', () => storage);
    matchMediaMock = mock.property(window, 'matchMedia', (query: string) => mqlPool.create(query));
  });

  afterEach(() => {
    storageMock.mock.restore();
    matchMediaMock.mock.restore();

    for (const attr of document.documentElement.getAttributeNames()) {
      document.documentElement.removeAttribute(attr);
    }

    mqlPool.reset();
    storage.clear();
  });

  test('should works correctly', () => {
    localStorage.setItem('foobar:color-scheme', 'dark');

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe(null);
    expect(document.documentElement.classList.contains('default-color-scheme-dark')).toBe(false);

    initColorScheme({ title: 'foobar' });

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe('dark');
    expect(document.documentElement.classList.contains('default-color-scheme-dark')).toBe(true);
  });

  test('should skip class add when `defaults` is false', () => {
    localStorage.setItem('foobar:color-scheme', 'light');

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe(null);
    expect(document.documentElement.classList.length).toBe(0);

    initColorScheme({ title: 'foobar', defaults: false });

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe('light');
    expect(document.documentElement.classList.length).toBe(0);
  });

  test('should apply preferred when store item is missing', () => {
    localStorage.clear();
    mqlPool.setDefault('(prefers-color-scheme: dark)', true);

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe(null);
    expect(document.documentElement.classList.length).toBe(0);

    initColorScheme({ title: 'foobar' });

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe('dark');
    expect(document.documentElement.classList.length).toBe(1);
    expect(document.documentElement.classList.contains('default-color-scheme-dark')).toBe(true);
  });
});
