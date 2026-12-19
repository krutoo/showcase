import { afterEach, beforeEach, describe, mock, test } from 'node:test';
import { MediaQueryListMock } from '@krutoo/utils/testing';
import { expect } from '@std/expect';
import { initColorScheme } from '../init-color-scheme.ts';

class MemoryStorage implements Storage {
  protected entries: Map<string, string>;

  constructor() {
    this.entries = new Map();

    return new Proxy(this, {
      get: (target, prop: string | symbol) => {
        if (typeof prop === 'symbol' || prop in target) {
          const value = Reflect.get(target, prop);

          return typeof value === 'function' ? value.bind(target) : value;
        }

        return target.getItem(prop) ?? undefined;
      },

      set: (target, prop: string | symbol, value: unknown) => {
        if (typeof prop === 'symbol' || prop in target) {
          return Reflect.set(target, prop, value);
        }

        target.setItem(prop, String(value));

        return true;
      },

      deleteProperty: (target, prop: string | symbol) => {
        if (typeof prop === 'symbol' || prop in target) {
          return Reflect.deleteProperty(target, prop);
        }

        target.removeItem(prop);

        return true;
      },

      ownKeys: target => {
        return Array.from(target.entries.keys());
      },

      getOwnPropertyDescriptor: (target, prop: string | symbol) => {
        if (typeof prop === 'string' && target.entries.has(prop)) {
          return {
            enumerable: true,
            configurable: true,
            value: target.getItem(prop),
          };
        }

        return Reflect.getOwnPropertyDescriptor(target, prop);
      },
    });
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
  protected map: Map<string, MediaQueryListMock[]>;
  protected defaults: Map<string, boolean>;

  constructor() {
    this.map = new Map();
    this.defaults = new Map();
  }

  setDefault(query: string, matches: boolean): void {
    this.defaults.set(query, matches);
  }

  create(query: string): MediaQueryListMock {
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

  simulateChange(entries: Array<{ query: string; matches: boolean }>): void {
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

  reset(): void {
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
    expect(document.documentElement.classList.contains('default-dark')).toBe(false);

    initColorScheme({ title: 'foobar' });

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe('dark');
    expect(document.documentElement.classList.contains('default-dark')).toBe(true);
  });

  test('should works correctly when light is stored', () => {
    localStorage.setItem('foobar:color-scheme', 'light');

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe(null);
    expect(document.documentElement.classList.contains('default-light')).toBe(false);

    initColorScheme({ title: 'foobar' });

    expect(document.documentElement.getAttribute('data-color-scheme')).toBe('light');
    expect(document.documentElement.classList.contains('default-light')).toBe(true);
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
    expect(document.documentElement.classList.contains('default-dark')).toBe(true);
  });
});
