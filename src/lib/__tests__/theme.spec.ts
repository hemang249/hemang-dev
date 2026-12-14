import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { theme } from '../theme.svelte.js';

function createStorage() {
	const data = new Map<string, string>();
	return {
		getItem: (key: string) => data.get(key) ?? null,
		setItem: (key: string, value: string) => void data.set(key, String(value)),
		removeItem: (key: string) => void data.delete(key),
		clear: () => data.clear()
	};
}

let storage: ReturnType<typeof createStorage>;
let root: { dataset: Record<string, string> };

beforeEach(() => {
	storage = createStorage();
	root = { dataset: {} };
	vi.stubGlobal('localStorage', storage);
	vi.stubGlobal('document', { documentElement: root });
	vi.stubGlobal('matchMedia', () => ({ matches: false }));
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('theme store', () => {
	it('defaults to comic style when nothing is saved', () => {
		theme.init();

		expect(theme.style).toBe('comic');
		expect(root.dataset.style).toBe('comic');
	});

	it('defaults to light mode when OS prefers light', () => {
		theme.init();

		expect(theme.mode).toBe('light');
		expect(root.dataset.mode).toBe('light');
	});

	it('follows OS dark preference on first visit', () => {
		vi.stubGlobal('matchMedia', () => ({ matches: true }));

		theme.init();

		expect(theme.mode).toBe('dark');
	});

	it('restores saved mode and style on init', () => {
		storage.setItem('theme-mode', 'dark');
		storage.setItem('theme-style', 'modern');

		theme.init();

		expect(theme.mode).toBe('dark');
		expect(theme.style).toBe('modern');
		expect(root.dataset.mode).toBe('dark');
		expect(root.dataset.style).toBe('modern');
	});

	it('treats an unknown saved style as comic', () => {
		storage.setItem('theme-style', 'garbage');

		theme.init();

		expect(theme.style).toBe('comic');
	});

	it('setMode updates the attribute and storage', () => {
		theme.init();

		theme.setMode('dark');

		expect(theme.mode).toBe('dark');
		expect(root.dataset.mode).toBe('dark');
		expect(storage.getItem('theme-mode')).toBe('dark');
	});

	it('setStyle updates the attribute and storage', () => {
		theme.init();

		theme.setStyle('modern');

		expect(theme.style).toBe('modern');
		expect(root.dataset.style).toBe('modern');
		expect(storage.getItem('theme-style')).toBe('modern');
	});

	it('toggleMode flips between light and dark', () => {
		theme.init();
		theme.setMode('light');

		theme.toggleMode();
		expect(root.dataset.mode).toBe('dark');

		theme.toggleMode();
		expect(root.dataset.mode).toBe('light');
		expect(storage.getItem('theme-mode')).toBe('light');
	});

	it('changing mode keeps the current style, and vice versa', () => {
		theme.init();
		theme.setStyle('modern');

		theme.setMode('dark');
		expect(root.dataset.style).toBe('modern');

		theme.setStyle('comic');
		expect(root.dataset.mode).toBe('dark');
	});
});
