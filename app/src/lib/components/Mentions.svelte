<script lang="ts">
	import { resolve } from '$app/paths';
	import type { LinkRef, Mention } from '#lib/domain/model.ts';

	// Without `week` the list is a plain set of links, titled by `heading`.
	let {
		week,
		pages,
		heading = 'Genoemd in'
	}: { week?: string; pages: (LinkRef & Partial<Mention>)[]; heading?: string } = $props();

	const COLLAPSE_ABOVE = 6;
	const id = $props.id();
	const total = $derived(`${pages.length} ${pages.length === 1 ? 'pagina' : "pagina's"}`);
</script>

<section class="mentions" aria-labelledby="{id}-heading">
	{#if pages.length}
		<details open={pages.length <= COLLAPSE_ABOVE}>
			<summary id="{id}-heading">{heading} ({total})</summary>
			<ul>
				{#each pages as mention (mention.href)}
					<li>
						<p>
							<a href={resolve(mention.href)}>{mention.title}</a>
							{#if mention.count}<small>· {mention.count}×</small>{/if}
						</p>
						{#if mention.excerpts?.length}
							<span>{@html mention.excerpts[0]}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</details>
	{:else}
		<h2 id="{id}-heading">{heading}</h2>
		<p>{week ? `Geen andere pagina noemt ${week}.` : 'Geen andere pagina verwijst hiernaar.'}</p>
	{/if}
</section>

<style>
	.mentions {
		margin-top: var(--space-6);
		border-top: 1px solid var(--line);
		padding-top: var(--space-4);
	}
	summary,
	.mentions h2 {
		font-family: var(--font-ui);
		font-size: 0.78rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--ink-soft);
		cursor: pointer;
	}
	.mentions h2 {
		cursor: default;
	}
	.mentions > p {
		font-family: var(--font-ui);
		font-size: 0.85rem;
		color: var(--ink-soft);
	}
	ul {
		list-style: none;
		margin: var(--space-3) 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(22rem, 100%), 1fr));
		column-gap: var(--space-5);
	}
	li {
		display: grid;
		gap: 0.15rem;
		padding: 0.55rem 0;
		border-top: 1px solid var(--line);
		font-size: 0.95rem;
		align-content: start;
	}
	li p {
		margin: 0;
	}
	li a {
		font-family: var(--font-ui);
		font-weight: 500;
		font-size: 0.9rem;
	}
	li small {
		font-family: var(--font-ui);
		color: var(--ink-soft);
		font-size: 0.75rem;
	}
	li span {
		color: var(--ink-soft);
		font-size: 0.9rem;
	}
	.mentions :global(mark) {
		background: var(--highlight-soft);
		color: var(--ink);
	}
</style>
