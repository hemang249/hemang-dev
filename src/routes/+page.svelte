<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<section class="space-y-8">
	<div class="space-y-2">
		<p class="text-sm text-fg-muted">Senior Software Engineer</p>
		<h1 class="text-5xl">Hi, I'm Hemang</h1>
		<p class="max-w-prose text-fg-muted">
			Theme preview. Use the toggles in the header to switch between light and dark, and between
			modern and comic.
		</p>
	</div>

	<div class="grid gap-6 md:grid-cols-2">
		<article class="card space-y-3">
			<span class="comic-burst">Featured</span>
			<h2 class="text-2xl">Project card</h2>
			<p class="text-fg-muted">Body copy stays readable in every theme.</p>
			<button type="button" class="btn">Call to action</button>
		</article>

		<article class="card space-y-3">
			<h2 class="text-2xl">Palette</h2>
			<div class="grid grid-cols-4 gap-2 text-xs">
				<div class="h-12 rounded-ctl border border-line bg-primary"></div>
				<div class="h-12 rounded-ctl border border-line bg-secondary"></div>
				<div class="h-12 rounded-ctl border border-line bg-accent"></div>
				<div class="h-12 rounded-ctl border border-line bg-surface-2"></div>
				<div class="h-12 rounded-ctl border border-line bg-success"></div>
				<div class="h-12 rounded-ctl border border-line bg-warning"></div>
				<div class="h-12 rounded-ctl border border-line bg-danger"></div>
				<div class="h-12 rounded-ctl border border-line bg-ring"></div>
			</div>
			<a href={resolve('/')} class="text-primary underline underline-offset-4">A text link</a>
		</article>
	</div>
</section>
