<script lang="ts">
	import { resolve } from '$app/paths';
	import type { LinkRef } from '#lib/domain/model.ts';

	let { previous, next }: { previous: LinkRef | null; next: LinkRef | null } = $props();
</script>

<nav class="pager" aria-label="Vorige en volgende">
	{#if previous}
		<a class="pager__previous" href={resolve(previous.href)}><span>Vorige</span>{previous.title}</a>
	{/if}
	{#if next}
		<a class="pager__next" href={resolve(next.href)}><span>Volgende</span>{next.title}</a>
	{/if}
</nav>

<style>
	.pager {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-3);
		max-width: var(--measure);
		margin-top: var(--space-6);
	}
	.pager a {
		display: grid;
		gap: 0.15rem;
		padding: 12px 14px;
		border: 1px solid var(--line);
		border-radius: 8px;
		text-decoration: none;
		color: var(--ink);
		font-family: var(--font-ui);
		font-size: 0.92rem;
		background: none;
		min-width: 0;
	}
	.pager a:hover {
		border-color: var(--accent);
	}
	.pager a span {
		font-size: 0.75rem;
		color: var(--ink-soft);
	}
	.pager__next {
		text-align: right;
		grid-column: 2;
	}

	@media (max-width: 780px) {
		.pager {
			grid-template-columns: minmax(0, 1fr);
		}
		.pager__next {
			grid-column: auto;
		}
	}
</style>
