export type Mode = 'light' | 'dark';
export type Style = 'modern' | 'comic';

const MODE_KEY = 'theme-mode';
const STYLE_KEY = 'theme-style';

function readMode(): Mode {
	if (typeof localStorage === 'undefined') return 'light';
	const saved = localStorage.getItem(MODE_KEY);
	if (saved === 'light' || saved === 'dark') return saved;
	return typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches
		? 'dark'
		: 'light';
}

function readStyle(): Style {
	if (typeof localStorage === 'undefined') return 'modern';
	const saved = localStorage.getItem(STYLE_KEY);
	return saved === 'comic' ? 'comic' : 'modern';
}

function apply(mode: Mode, style: Style) {
	const root = document.documentElement;
	root.dataset.mode = mode;
	root.dataset.style = style;
}

class Theme {
	mode = $state<Mode>('light');
	style = $state<Style>('modern');

	/** Call once in the browser, on mount. The no-flash script in app.html has already set the attributes. */
	init() {
		this.mode = readMode();
		this.style = readStyle();
		apply(this.mode, this.style);
	}

	setMode(mode: Mode) {
		this.mode = mode;
		localStorage.setItem(MODE_KEY, mode);
		apply(this.mode, this.style);
	}

	setStyle(style: Style) {
		this.style = style;
		localStorage.setItem(STYLE_KEY, style);
		apply(this.mode, this.style);
	}

	toggleMode() {
		this.setMode(this.mode === 'light' ? 'dark' : 'light');
	}
}

export const theme = new Theme();
