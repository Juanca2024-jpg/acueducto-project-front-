import { setCache, getCache, sweep, delCache } from '../storageCache';
import { vi } from 'vitest';
beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2025-01-01T00:00:00Z')); // Date.now() estable
});

afterEach(() => {
  vi.useRealTimers();
});

it('guarda y recupera dentro del TTL', () => {
  setCache('k', { a: 1 }, 1000);
  expect(getCache<{a:number}>('k')).toEqual({ a: 1 });
});

it('expira tras el TTL', () => {
  setCache('k', 123, 1000);
  vi.advanceTimersByTime(1001);
  expect(getCache<number>('k')).toBeNull();
});

it('sweep borra por prefijo', () => {
  setCache('p:1', 'x', 1000);
  setCache('p:2', 'y', 1000);
  sweep('p:');
  expect(getCache<string>('p:1')).toBeNull();
  expect(getCache<string>('p:2')).toBeNull();
});

it('delCache elimina una clave', () => {
  setCache('k', 'x', 1000);
  delCache('k');
  expect(getCache('k')).toBeNull();
});
