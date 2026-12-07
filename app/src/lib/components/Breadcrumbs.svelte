<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Breadcrumb } from '#lib/domain/model.ts';

	let { breadcrumbs }: { breadcrumbs: Breadcrumb[] } = $props();
</script>

<nav class="breadcrumbs" aria-label="Broodkruimel">
	{#each breadcrumbs as crumb, i (i)}
		{#if i > 0}<span aria-hidden="true">›</span>{/if}
		{#if crumb.href}<a href={resolve(crumb.href)}>{crumb.label}</a>{:else}<span>{crumb.label}</span>{/if}
	{/each}
</nav>

<style>
	.breadcrumbs {
		font-family: var(--font-ui);
		font-size: 0.8rem;
		color: var(--ink-soft);
	}
	.breadcrumbs a {
		color: var(--ink-soft);
	}
	/* Spacing in CSS, because whitespace inside the separator span does not survive rendering reliably. */
	.breadcrumbs span[aria-hidden] {
		margin-inline: 0.35em;
	}
</style>
