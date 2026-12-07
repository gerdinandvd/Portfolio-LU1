<script lang="ts">
	import type { Heading } from '#lib/domain/model.ts';

	let { headings }: { headings: Heading[] } = $props();
</script>

<ul>
	{#each headings as heading (heading.anchor)}
		<li class="level-{heading.level}"><a href="#{heading.anchor}">{heading.text}</a></li>
	{/each}
</ul>
