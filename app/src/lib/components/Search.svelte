<script lang="ts">
	import { resolve } from '$app/paths';
	import { MIN_QUERY_LENGTH, SEARCH_INDEX_PATH, search, type IndexedPage } from '#lib/domain/search.ts';

	let query = $state('');
	let open = $state(false);
	let index = $state<IndexedPage[] | null>(null);
	let failed = $state(false);
	let input: HTMLInputElement | undefined = $state();
	let list: HTMLUListElement | undefined = $state();
	let root: HTMLDivElement | undefined = $state();

	const LIST_ID = 'search-results';

	const hasQuery = $derived(query.trim().length >= MIN_QUERY_LENGTH);
	const result = $derived(index ? search(index, query) : { hits: [], more: 0 });
	const hits = $derived(result.hits);
	const expanded = $derived(open && hasQuery);
	const status = $derived(
		!hasQuery
			? ''
			: failed
				? 'Zoeken lukt nu niet. Probeer het later opnieuw.'
				: !index
					? 'Laden…'
					: hits.length === 0
						? 'Niets gevonden.'
						: `${hits.length + result.more} ${hits.length + result.more === 1 ? 'resultaat' : 'resultaten'}`
	);

	// Kept so a second focus while the first request is pending does not fetch again.
	let request: Promise<void> | null = null;

	// Fetched on first focus so pages that never search do not pay for the index.
	function loadIndex() {
		if (index || request) return;
		failed = false;
		request = fetch(resolve(SEARCH_INDEX_PATH))
			.then((response) => {
				if (!response.ok) throw new Error(`search index: HTTP ${response.status}`);
				return response.json() as Promise<IndexedPage[]>;
			})
			.then((entries) => {
				index = entries;
			})
			.catch(() => {
				failed = true;
				// Lets the next focus try again.
				request = null;
			});
	}

	function close() {
		open = false;
	}

	function onInputKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			close();
		} else if (event.key === 'Enter') {
			list?.querySelector('a')?.click();
		} else if (event.key === 'ArrowDown') {
			const first = list?.querySelector('a');
			if (first) {
				event.preventDefault();
				first.focus();
			}
		}
	}

	function onListKeydown(event: KeyboardEvent) {
		const links = [...(list?.querySelectorAll('a') ?? [])];
		const i = links.indexOf(document.activeElement as HTMLAnchorElement);
		if (event.key === 'ArrowDown' && i < links.length - 1) {
			event.preventDefault();
			links[i + 1].focus();
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			(i > 0 ? links[i - 1] : input)?.focus();
		} else if (event.key === 'Escape') {
			close();
			input?.focus();
		}
	}

	function onFocusOut(event: FocusEvent) {
		if (!root?.contains(event.relatedTarget as Node | null)) close();
	}

	function onDocumentClick(event: MouseEvent) {
		if (!(event.target as Element).closest('.search')) close();
	}
</script>

<svelte:document onclick={onDocumentClick} />

<!-- svelte-ignore a11y_no_static_element_interactions focusout only closes the results when focus leaves the search -->
<div class="search" bind:this={root} onfocusout={onFocusOut}>
	<label class="visually-hidden" for="search-input">Zoeken in het portfolio</label>
	<input
		id="search-input"
		bind:this={input}
		bind:value={query}
		type="search"
		placeholder="Zoeken in het portfolio"
		autocomplete="off"
		role="combobox"
		aria-autocomplete="list"
		aria-controls={LIST_ID}
		aria-expanded={expanded}
		onfocus={loadIndex}
		oninput={() => (open = true)}
		onkeydown={onInputKeydown}
	/>
	<p role="status" class="visually-hidden">{status}</p>
	{#if expanded}
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions the list only catches arrow keys bubbling up from the focused result links -->
		<ul id={LIST_ID} class="search__results" bind:this={list} onkeydown={onListKeydown}>
			{#each hits as hit (hit.href)}
				<li>
					<a href={resolve(hit.href)} onclick={close}>
						<small>{hit.section}</small>
						<b>{hit.title}</b>
						{#if hit.excerpt}<span>{@html hit.excerpt}</span>{/if}
					</a>
				</li>
			{:else}
				<li class="search__empty">
					{index ? 'Niets gevonden.' : failed ? 'Zoeken lukt nu niet. Probeer het later opnieuw.' : 'Laden…'}
				</li>
			{/each}
			{#if result.more > 0}
				<li class="search__empty">
					Nog {result.more} {result.more === 1 ? 'resultaat' : 'resultaten'}; verfijn je zoekterm.
				</li>
			{/if}
		</ul>
	{/if}
</div>

<style>
	.search {
		position: relative;
		margin-left: auto;
		flex: 0 1 15rem;
		min-width: 8rem;
	}
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}
	.search input {
		width: 100%;
		font: inherit;
		font-size: 0.9rem;
		padding: 0.5rem 0.7rem;
		border-radius: var(--radius);
		border: 1px solid var(--line-strong);
		background: var(--paper);
		color: var(--ink);
	}
	.search input::placeholder {
		color: var(--ink-soft);
		opacity: 1;
	}
	.search__results {
		position: absolute;
		top: calc(100% + 6px);
		right: 0;
		z-index: 45;
		width: min(28rem, calc(100vw - 32px));
		max-height: 50dvh;
		overflow: auto;
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 10px;
		box-shadow: var(--shadow-pop);
		margin: 0;
		padding: var(--space-1);
		list-style: none;
	}
	.search__results a {
		display: block;
		padding: 0.5rem 0.6rem;
		border-radius: 4px;
		color: var(--ink);
		text-decoration: none;
	}
	.search__results a:hover,
	.search__results a:focus-visible,
	.search__results:not(:focus-within) li:first-child a {
		background: var(--accent-soft);
	}
	.search__results small {
		display: block;
		font-size: 0.72rem;
		color: var(--ink-soft);
	}
	.search__results b {
		display: block;
		font-size: 0.88rem;
	}
	.search__results span {
		display: block;
		font-size: 0.8rem;
		color: var(--ink-soft);
	}
	.search__results :global(mark) {
		background: var(--highlight-soft);
		color: var(--ink);
	}
	.search__empty {
		padding: 0.6rem;
		font-size: 0.85rem;
		color: var(--ink-soft);
	}

	@media (pointer: coarse) {
		.search input {
			font-size: 16px;
		}
	}
	@media (max-width: 780px) {
		.search {
			flex: 1 1 8rem;
		}
	}
	/* On a phone the search field gets its own row, so the brand and the buttons stay on one line. */
	@media (max-width: 640px) {
		.search {
			order: 5;
			flex-basis: 100%;
			margin-left: 0;
		}
	}
</style>
