<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { navLinks } from '#lib/nav.js';
	import './Header.css';

	let menuOpen = $state(false);
	const sectionHref = (id: string) => resolve(`/#${id}` as '/');

	function closeMenu() {
		menuOpen = false;
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') closeMenu();
	}
</script>

<svelte:window onkeydown={onKeydown} />

<header class="sticky top-0 z-50 border-b border-line bg-surface">
	<div class="relative mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
		<a href={resolve('/')} class="font-display text-xl text-fg">Hemang</a>

		<nav aria-label="Primary" class="hidden items-center gap-5 md:flex">
			{#each navLinks as link (link.id)}
				<a
					href={sectionHref(link.id)}
					class="header-nav-link"
					aria-current={page.url.hash === `#${link.id}` ? 'location' : undefined}
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-3">
			<div class="hidden md:block">
				<ThemeToggle />
			</div>

			<button
				type="button"
				class="header-menu-btn md:hidden"
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				aria-label={menuOpen ? 'Close menu' : 'Open menu'}
				onclick={() => (menuOpen = !menuOpen)}
			>
				{menuOpen ? '✕' : '☰'}
			</button>
		</div>

		{#if menuOpen}
			<div
				id="mobile-menu"
				class="absolute inset-x-0 top-full border-b border-line bg-surface md:hidden"
			>
				<nav aria-label="Mobile" class="flex flex-col gap-3 px-4 pt-4">
					{#each navLinks as link (link.id)}
						<a
							href={sectionHref(link.id)}
							class="header-nav-link"
							aria-current={page.url.hash === `#${link.id}` ? 'location' : undefined}
							onclick={closeMenu}
						>
							{link.label}
						</a>
					{/each}
				</nav>
				<div class="px-4 py-4">
					<ThemeToggle />
				</div>
			</div>
		{/if}
	</div>
</header>
