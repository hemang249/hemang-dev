<script lang="ts">
	import { resolve } from '$app/paths';
	import me from '#lib/assets/me.jpeg';
	import './Hero.css';

	const contactHref = resolve(`/#contact` as '/');
	const cvHref = 'https://drive.google.com/file/d/1U-bToynHl_Mhd9vIsRfiXLxZvMvUFZl6/view?usp=sharing';

	const MAX_TILT = 4; // degrees either side of rest
	let tilt = $state(0);

	// Pointer right of centre -> tilt left (negative); left of centre -> tilt right.
	function onPointerMove(e: PointerEvent) {
		const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
		const fraction = ((e.clientX - box.left) / box.width) * 2 - 1; // -1 (left edge) .. 1 (right edge)
		tilt = -fraction * MAX_TILT;
	}

	function onPointerLeave() {
		tilt = 0;
	}
</script>

<section class="hero mt-8 grid items-start gap-10 py-6 md:grid-cols-2">
	<div class="space-y-6">
		<div class="space-y-2">
			<p class="text-sm text-fg-muted">Senior Software Engineer</p>
			<h1 class="text-5xl">Hi, I'm Hemang</h1>
				<p class="flex items-center gap-2 text-lg text-fg-muted">
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						width="20"
						height="20"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
						<circle cx="12" cy="10" r="2.5" />
					</svg>
					<span>Berlin, Germany</span>
				</p>
		</div>
		<p class="text-lg text-fg-muted">
			I'm a Senior Software Engineer with 7 years of experience building web applications for both early-stage startups and established companies. I can work on both the Frontend and the Backend. I am currently working at mobile.de GmbH. 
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
			style="--tilt: {tilt}deg"
			onpointermove={onPointerMove}
			onpointerleave={onPointerLeave}
		/>
	</div>
</section>
