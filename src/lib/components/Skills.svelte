<script lang="ts">
	import './Skills.css';

	// Placeholder groups and items: edit to match your actual skills.
	const groups = [
		{
			title: 'Programming Languages',
			items: ['JavaScript / TypeScript', 'HTML / CSS', 'Dart', 'Java', 'Kotlin']
		},
		{
			title: 'Frameworks',
			items: [
				'React',
				'Next.js',
				'Svelte',
				'SvelteKit',
				'Node.js',
				'Express',
				'Fastify',
				'Flutter',
				'Spring Boot'
			]
		},
		{
			title: 'Concepts',
			items: [
				'REST',
				'Databases (SQL / NoSQL)',
				'Web Accessibility',
				'Technical Mentoring',
				'AI Assisted Development (Claude Code)'
			]
		}
	];
</script>

<section id="skills" class="skills space-y-8">
	<h2 class="text-3xl">Skills</h2>

	{#each groups as group (group.title)}
		<div class="skills-group space-y-4">
			<h3 class="text-xl">{group.title}</h3>
			<ul class="skills-list">
				{#each group.items as item (item)}
					<li class="skills-item">{item}</li>
				{/each}
			</ul>
		</div>
	{/each}
</section>
