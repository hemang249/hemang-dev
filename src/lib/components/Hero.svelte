<script lang="ts">
	import { resolve } from '$app/paths';
	import me from '#lib/assets/me.jpeg';
	import './Hero.css';

	const contactHref = resolve(`/#contact` as '/');
	const cvHref = resolve(`/cv.pdf` as '/');
</script>

<section class="mt-8 grid items-start gap-10 md:grid-cols-2">
	<div class="space-y-6">
		<div class="space-y-2">
			<p class="text-sm text-fg-muted">Senior Software Engineer</p>
			<h1 class="text-5xl">Hi, I'm Hemang</h1>
		</div>
		<p class="text-lg text-fg-muted">
			Write a few sentences about yourself here: what you build, what you care about, and what
			you're looking for.
		</p>

		<div class="flex flex-wrap gap-4">
			<a class="btn" href={cvHref} target="_blank" rel="noopener">View CV</a>
			<a class="btn" href={contactHref}>Contact</a>
		</div>
	</div>

	<div class="flex justify-center md:justify-end">
		<img
			src={me}
			alt="Portrait of Hemang"
			class="hero-photo aspect-square w-full max-w-xs object-cover"
		/>
	</div>
</section>
