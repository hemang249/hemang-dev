<script lang="ts">
	import { theme, type Mode, type Style } from '#lib/theme.svelte.js';

	const modes: { value: Mode; label: string }[] = [
		{ value: 'light', label: '☀ Light' },
		{ value: 'dark', label: '☾ Dark' }
	];

	const styles: { value: Style; label: string }[] = [
		{ value: 'modern', label: 'Modern' },
		{ value: 'comic', label: 'Comic' }
	];
</script>

<div class="flex flex-wrap items-center gap-3">
	<div role="group" aria-label="Colour mode" class="segmented">
		{#each modes as m (m.value)}
			<button
				type="button"
				aria-pressed={theme.mode === m.value}
				onclick={() => theme.setMode(m.value)}
			>
				{m.label}
			</button>
		{/each}
	</div>

	<div role="group" aria-label="Visual style" class="segmented">
		{#each styles as s (s.value)}
			<button
				type="button"
				aria-pressed={theme.style === s.value}
				onclick={() => theme.setStyle(s.value)}
			>
				{s.label}
			</button>
		{/each}
	</div>
</div>

<style>
	.segmented {
		display: inline-flex;
		border: var(--border-w) solid var(--line);
		border-radius: var(--r-ctl);
		overflow: hidden;
		background-color: var(--surface);
	}

	.segmented button {
		padding: 0.35rem 0.8rem;
		font-size: 0.875rem;
		font-family: var(--ff-body);
		color: var(--fg);
		background: transparent;
		cursor: pointer;
	}

	.segmented button + button {
		border-left: var(--border-w) solid var(--line);
	}

	.segmented button[aria-pressed='true'] {
		background-color: var(--primary);
		color: var(--fg-on-primary);
		font-weight: 700;
	}
</style>
