import { beforeEach, expect, test } from 'bun:test';
import { dubPid } from './dub-pid';

const store = new Map<string, string>();
(globalThis as Record<string, unknown>).localStorage = {
  getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
  setItem: (key: string, value: string) => void store.set(key, value),
  removeItem: (key: string) => void store.delete(key),
};

beforeEach(() => store.clear());

test('a missing player id is created once, saved, and reused', () => {
  const first = dubPid();
  expect(first).toMatch(/^[0-9a-f-]{36}$/);
  expect(store.get('dub_pid')).toBe(first);
  expect(dubPid()).toBe(first);
});

test('an existing player id is reused unchanged', () => {
  store.set('dub_pid', 'abc123');
  expect(dubPid()).toBe('abc123');
  expect(store.get('dub_pid')).toBe('abc123');
});
