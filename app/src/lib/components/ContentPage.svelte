<script lang="ts">
	import { tick } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import type { PageView } from '#lib/domain/model.ts';
	import Breadcrumbs from './Breadcrumbs.svelte';
	import TableOfContents from './TableOfContents.svelte';
	import VersionTabs, { type VersionMode } from './VersionTabs.svelte';
	import Mentions from './Mentions.svelte';
	import Pager from './Pager.svelte';

	let { view }: { view: PageView } = $props();

	// Resets to the latest version whenever another page is shown.
	let mode = $derived<VersionMode>(view.versions.length - 1);

	const headings = $derived([
		...view.intro.headings,
		...(mode === 'side-by-side'
			? view.versions.flatMap((version) => version.headings)
			: (view.versions[mode]?.headings ?? []))
	]);

	// The title stays above the inline table of contents, which is part of the opening of the page.
	const TITLE = /^\s*<h1[\s\S]*?<\/h1>\s*/;
	const title = $derived(TITLE.exec(view.intro.html)?.[0] ?? '');
	const introBody = $derived(view.intro.html.slice(title.length));

	// :target does not follow client-side navigation, so the target is marked by hand.
	function markHashTarget(target: HTMLElement | null) {
		document.querySelector('.hash-target')?.classList.remove('hash-target');
		target?.classList.add('hash-target');
	}

	// A link may point at a heading inside a hidden version; reveal that version first.
	async function revealHashTarget() {
		const id = decodeURIComponent(location.hash.slice(1));
		const target = id ? document.getElementById(id) : null;
		markHashTarget(target);
		if (!target || mode === 'side-by-side') return;
		const panel = target.closest<HTMLElement>('[data-version]');
		if (!panel) return;
		const index = Number(panel.dataset.version);
		if (index === mode) return;
		mode = index;
		await tick();
		target.scrollIntoView();
	}

	afterNavigate(() => {
		revealHashTarget();
	});
</script>

<svelte:window onhashchange={revealHashTarget} />

<div class="page">
	<main id="main" tabindex="-1">
		<article>
			<Breadcrumbs breadcrumbs={view.breadcrumbs} />

			<div class="prose">
				{@html title}
				{#if headings.length}
					<details class="toc-inline">
						<summary>Op deze pagina</summary>
						<TableOfContents {headings} />
					</details>
				{/if}
				{@html introBody}
				{#if view.versions.length}
					<VersionTabs versions={view.versions} {mode} onselect={(next) => (mode = next)} />
				{/if}
			</div>

			{#if view.mentions}
				<Mentions week={view.mentions.week} pages={view.mentions.pages} />
			{/if}
			{#if view.usedIn}
				<Mentions heading="Gebruikt in" pages={view.usedIn} />
			{/if}

			<Pager previous={view.previous} next={view.next} />
		</article>
	</main>

	{#if headings.length}
		<aside class="toc" aria-label="Op deze pagina">
			<p>Op deze pagina</p>
			<TableOfContents {headings} />
			<a class="to-top" href="#main">↑ Naar boven</a>
		</aside>
	{/if}
</div>

<style>
	/* Rendered Markdown arrives through {@html}, so its elements need :global. */
	.prose {
		font-size: 1.04rem;
		line-height: 1.65;
	}
	.prose > :global(* + *) {
		margin-top: 0.9em;
	}
	.prose > :global(.versions) {
		margin-top: 1.5em;
	}
	/* Only running text keeps a readable measure; tables may use the full card width. */
	.prose :global(:is(p, ul, ol, blockquote, h1, h2, h3, h4, h5, h6, hr, pre, .audio, .turn)) {
		max-width: var(--measure);
	}
	.prose :global(a) {
		overflow-wrap: anywhere;
	}
	.prose :global(h1) {
		margin-top: 0;
	}
	.prose :global(h2) {
		margin-top: 2.6em;
		padding-top: 0.9em;
		border-top: 1px solid var(--line);
	}
	.prose :global(h2:first-child) {
		margin-top: 0;
		padding-top: 0;
		border-top: 0;
	}
	.prose :global(h3) {
		margin-top: 1.6em;
	}
	.prose :global(:is(h4, h5, h6)) {
		font-family: var(--font-ui);
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--ink-soft);
		margin-top: 1.6em;
	}
	.prose :global(:is(h1, h2, h3, h4, h5, h6, tr)) {
		scroll-margin-top: calc(var(--subnav-offset) + var(--space-5));
	}
	.prose :global(:is(ul, ol)) {
		padding-left: 1.3rem;
	}
	.prose :global(li + li) {
		margin-top: 0.3em;
	}
	.prose :global(blockquote) {
		margin-inline: 0;
		padding: 0.2em 0 0.2em 1.1em;
		border-left: 3px solid var(--accent);
		font-style: italic;
	}
	.prose :global(code) {
		background: var(--sunken);
		padding: 0.05em 0.3em;
		border-radius: 3px;
		overflow-wrap: anywhere;
	}
	.prose :global(pre) {
		background: var(--sunken);
		padding: var(--space-4);
		border-radius: var(--radius);
		overflow-x: auto;
		font-size: 0.85rem;
	}
	.prose :global(pre code) {
		background: none;
		padding: 0;
	}
	.prose :global(hr) {
		border: 0;
		border-top: 1px solid var(--line);
		margin-block: 2em;
	}
	.prose :global(a.auto) {
		color: inherit;
		text-decoration: underline dotted var(--accent);
		text-decoration-thickness: 1.5px;
		text-underline-offset: 3px;
	}
	.prose :global(a.auto:hover) {
		color: var(--accent);
	}
	/* A feedback number would otherwise break at its hyphen. */
	.prose :global(tr[id^='f-'] > td:first-child) {
		white-space: nowrap;
	}
	.prose :global(tr:target td),
	.prose :global(:is(h2, h3, h4):target),
	.prose :global(tr.hash-target td),
	.prose :global(:is(h2, h3, h4).hash-target) {
		background: var(--highlight-soft);
	}
	main:focus {
		outline: none;
	}
	.page:has(:global(.versions--side-by-side)) {
		grid-template-columns: minmax(0, 1fr);
	}
	.page:has(:global(.versions--side-by-side)) :is(.toc, .toc-inline) {
		display: none;
	}

	/* Provenance lines; two in a row read as one block. */
	.prose :global(p.meta) {
		font: 0.85rem/1.5 var(--font-ui);
		color: var(--ink-soft);
		padding-left: 0.75rem;
		border-left: 2px solid var(--line);
	}
	.prose :global(p.meta strong) {
		color: var(--ink);
	}
	.prose > :global(p.meta + p.meta),
	.prose :global(.version > p.meta + p.meta) {
		margin-top: 0.3em;
	}

	/* Status words: the shape of the circle says how far along something is, without traffic-light colours. */
	.prose :global(.status) {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		font-weight: 500;
		white-space: nowrap;
	}
	.prose :global(.status::before) {
		content: '';
		flex: none;
		width: 11px;
		height: 11px;
		border-radius: 50%;
		border: 1.5px solid var(--accent);
	}
	.prose :global(.status[data-status='done']::before) {
		background: var(--accent);
	}
	.prose :global(.status[data-status='partial']::before) {
		background: linear-gradient(90deg, var(--accent) 50%, transparent 50%);
	}
	.prose :global(.status[data-status='open']::before) {
		border-style: dashed;
	}

	.prose :global(.audio) {
		margin-inline: 0;
		display: grid;
		gap: var(--space-2);
		padding: var(--space-3) var(--space-4);
		border: 1px solid var(--line);
		border-radius: 12px;
		background: var(--sunken);
		font-family: var(--font-ui);
		font-size: 0.85rem;
	}
	.prose :global(.audio audio) {
		width: 100%;
	}

	/* Transcript turns: an avatar with the speaker's initial, the text indented beside it. */
	.prose :global(.turn) {
		position: relative;
		padding-left: 3.2rem;
		min-height: 2.2rem;
	}
	.prose :global(.turn + .turn) {
		margin-top: var(--space-4);
	}
	.prose :global(.turn::before) {
		content: attr(data-initial);
		position: absolute;
		left: 0;
		top: 0.1rem;
		display: grid;
		place-items: center;
		width: 2.2rem;
		height: 2.2rem;
		border-radius: 50%;
		border: 1px solid var(--line);
		background: var(--sunken);
		color: var(--ink-soft);
		font: 600 0.85rem/1 var(--font-ui);
	}
	.prose :global(.turn[data-speaker='other']::before) {
		border-color: var(--accent);
		background: var(--accent);
		color: var(--surface);
	}
	.prose :global(.turn > * + *) {
		margin-top: 0.6em;
	}
	.prose :global(.turn > p:first-child > strong:first-child) {
		font-family: var(--font-ui);
		font-size: 0.8rem;
		color: var(--ink-soft);
	}
	.prose :global(.turn[data-speaker='other'] > p:first-child > strong:first-child) {
		color: var(--accent);
	}

	.toc {
		position: sticky;
		top: calc(var(--subnav-offset) + var(--space-5));
		font-family: var(--font-ui);
		font-size: 0.85rem;
		max-height: calc(100vh - var(--subnav-offset) - var(--space-6));
		overflow: auto;
	}
	.toc p {
		font-size: 0.72rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--ink-soft);
		margin-bottom: 0.5rem;
	}
	.toc :global(ul),
	.toc-inline :global(ul) {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 2px;
	}
	.toc :global(a) {
		display: block;
		padding: 3px 8px;
		border-radius: 5px;
		color: var(--ink);
		font-weight: 500;
		text-decoration: none;
		line-height: 1.35;
	}
	.toc :global(a:hover) {
		color: var(--ink);
		background: var(--accent-soft);
	}
	.toc :global(.level-3),
	.toc-inline :global(.level-3) {
		margin-left: 8px;
		border-left: 1px solid var(--line);
	}
	.toc :global(.level-3 a) {
		padding-left: 12px;
		font-size: 0.8rem;
		font-weight: 400;
		color: var(--ink-soft);
	}
	.toc .to-top {
		display: inline-block;
		margin-top: 14px;
		padding: 5px 10px;
		border: 1px solid var(--line);
		border-radius: 999px;
		font-size: 0.78rem;
		line-height: 1.2;
	}
	.toc .to-top:hover {
		border-color: var(--accent);
		color: var(--accent);
		background: none;
	}
	.toc-inline {
		display: none;
		font-family: var(--font-ui);
		font-size: 0.88rem;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: var(--paper);
	}
	.toc-inline summary {
		padding: 0.6rem 0.9rem;
		cursor: pointer;
		font-weight: 600;
	}
	.toc-inline :global(ul) {
		padding: 0 0.9rem 0.7rem;
		gap: 0.2rem;
	}
	.toc-inline :global(a) {
		color: var(--ink);
		font-weight: 500;
	}
	.toc-inline :global(.level-3 a) {
		padding-left: 0.6rem;
		font-weight: 400;
		color: var(--ink-soft);
	}

	@media (max-width: 1150px) {
		.toc {
			display: none;
		}
		.toc-inline {
			display: block;
		}
	}
	@media (max-width: 640px) {
		.prose :global(.turn) {
			padding-left: 0;
		}
		.prose :global(.turn::before) {
			display: none;
		}
	}
</style>
