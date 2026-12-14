<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import favicon from '#lib/assets/favicon.svg';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { theme } from '#lib/theme.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => theme.init());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="border-b border-line bg-surface">
	<div class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
		<span class="font-display text-xl">Hemang</span>
		<ThemeToggle />
	</div>
</header>

<main class="mx-auto max-w-5xl px-4 py-10">
	{@render children()}
</main>
