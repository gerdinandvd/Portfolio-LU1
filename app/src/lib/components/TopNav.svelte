<script lang="ts">
	import { untrack } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { NavEntry, NavSection, SectionId } from '#lib/domain/model.ts';
	import { findCurrentSection, isEntryActive, splitSeriesLabels } from '#lib/domain/current-page.ts';
	import { sectionHeading } from '#lib/domain/sections.ts';
	import SectionIcon from './SectionIcon.svelte';

	let { navigation, currentSlug, open }: { navigation: NavSection[]; currentSlug: string; open: boolean } = $props();

	// The logo already leads to the start page, so it needs no item of its own.
	const sections = $derived(navigation.filter((section) => section.id !== 'start'));
	const currentId = $derived(findCurrentSection(navigation, currentSlug)?.id ?? null);

	const compact = new MediaQuery('max-width: 1100px');
	const hoverCapable = new MediaQuery('hover: hover');
	const desktop = new MediaQuery('min-width: 1101px');
	const hoverDesktop = { get current() { return desktop.current && hoverCapable.current; } };

	/** Opened by click or keyboard; hover opens a panel through CSS alone. */
	let expanded = $state<SectionId | null>(null);
	/** After a link in a panel is followed, hover must not keep that panel over the new page. */
	let suppressed = $state<SectionId | null>(null);
	/** Needed so Escape can close a panel that only hover (CSS) has opened. */
	let hovered: SectionId | null = null;

	afterNavigate(() => {
		expanded = null;
	});

	// The mobile menu would otherwise open with every chapter folded, hiding where the reader is.
	$effect(() => {
		if (open) untrack(() => (expanded = currentId));
	});

	function toggle(id: SectionId, event: MouseEvent) {
		// detail is 0 for keyboard activation, where the pointer position says nothing.
		const openedByHover = hoverDesktop.current && event.detail > 0 && hovered === id && suppressed !== id;
		if (expanded === id || openedByHover) {
			expanded = null;
			if (openedByHover) suppressed = id;
		} else {
			expanded = id;
		}
	}

	function onDocumentClick(event: MouseEvent) {
		const target = event.target as Element;
		const item = target.closest<HTMLElement>('.topnav [data-section]');
		if (!item) {
			// The menu button's own click must not cancel the chapter that opening the menu just unfolded.
			if (!target.closest('[data-menu-toggle]')) expanded = null;
		} else if (target.closest('a')) suppressed = item.dataset.section as SectionId;
	}

	function onDocumentPointerOver(event: PointerEvent) {
		const item = (event.target as Element).closest<HTMLElement>('.topnav [data-section]');
		hovered = (item?.dataset.section as SectionId | undefined) ?? null;
		if (suppressed && hovered !== suppressed) suppressed = null;
	}

	function onDocumentKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape') return;
		const active = document.activeElement;
		const inPanel = active?.closest('.panel');
		// A hidden panel cannot keep focus; without this it falls to the document.
		if (inPanel) inPanel.closest('.item')?.querySelector<HTMLElement>('.item__button')?.focus();
		expanded = null;
		if (hovered) suppressed = hovered;
	}

	function onItemFocusOut(event: FocusEvent, id: SectionId) {
		if (!desktop.current || expanded !== id) return;
		const next = event.relatedTarget as Node | null;
		if (next && !(event.currentTarget as HTMLElement).contains(next)) expanded = null;
	}

	function onNavPointerLeave() {
		hovered = null;
		if (hoverDesktop.current) expanded = null;
	}

	const seriesItems = (entry: NavEntry) => {
		const series = entry.series ?? [];
		const { items } = splitSeriesLabels(series.map((link) => link.label));
		return series.map((link, index) => ({ label: items[index], href: link.href }));
	};
</script>

<svelte:document onclick={onDocumentClick} onpointerover={onDocumentPointerOver} onkeydown={onDocumentKeydown} />

{#snippet entryList(entries: NavEntry[])}
	<ul class="links">
		{#each entries as entry (entry.href)}
			<li>
				<a href={resolve(entry.href)} aria-current={isEntryActive(entry, currentSlug) ? 'page' : undefined}>{entry.title}</a>
				{#if entry.series}
					<span class="chips">
						{#each seriesItems(entry) as item (item.href)}
							<a href={resolve(item.href)} aria-current={item.href === currentSlug ? 'page' : undefined}>{item.label}</a>
						{/each}
					</span>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<nav class={['topnav', { open }]} id="topnav" aria-label="Hoofdstukken" onpointerleave={onNavPointerLeave}>
	{#each sections as section, index (section.id)}
		{#if section.id === 'bijlagen'}
			<span class="separator" aria-hidden="true"></span>
		{/if}
		<div
			class={[
				'item',
				{
					current: section.id === currentId,
					expanded: expanded === section.id,
					suppressed: suppressed === section.id,
					end: index >= sections.length - 2,
					wide: section.folders.length > 0
				}
			]}
				data-section={section.id}
				onfocusout={(event) => onItemFocusOut(event, section.id)}
			>
			<button
				type="button"
				class="item__button"
				aria-expanded={expanded === section.id}
				aria-controls="panel-{section.id}"
onclick={(event) => toggle(section.id, event)}
				>
					<span class="icon-wrap">
						<SectionIcon id={section.id} />
						{#if section.number}<span class="number" aria-hidden="true">{section.number}</span>{/if}
					</span>
					<span>{section.short}</span>
					<span class="chevron" aria-hidden="true"></span>
				</button>
			<div class="panel" id="panel-{section.id}">
				<div class="panel__inner">
					<p class="panel__head"><SectionIcon id={section.id} size={18} />{sectionHeading(section)}</p>
					{#if section.entries.length}
						{@render entryList(section.entries)}
					{/if}
					{#if section.folders.length}
						<div class="folders">
								{#each section.folders as folder (folder.name)}
									{#if compact.current}
										<details class="folder-group" open={folder.entries.some((entry) => isEntryActive(entry, currentSlug))}>
											<summary class="folder">{folder.name}</summary>
											{@render entryList(folder.entries)}
										</details>
									{:else}
										<div>
											<p class="folder">{folder.name}</p>
											{@render entryList(folder.entries)}
										</div>
									{/if}
								{/each}
						</div>
					{/if}
				</div>
			</div>
		</div>
	{/each}
</nav>

<style>
	.topnav {
		display: flex;
		align-self: stretch;
		/* Sits after search and theme toggle in the DOM so tab order follows the mobile layout. */
		order: -1;
		margin-left: var(--space-3);
		font-family: var(--font-ui);
	}
	.separator {
		width: 1px;
		margin: 14px 6px;
		background: var(--line);
	}
	.item {
		position: relative;
		display: flex;
	}
	.item__button {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 4px;
		padding: 0 0.95rem;
		border: 0;
		background: none;
		color: var(--ink-soft);
		font: 500 0.76rem var(--font-ui);
		white-space: nowrap;
		cursor: pointer;
	}
	.icon-wrap {
		position: relative;
		display: inline-flex;
	}
	.number {
		position: absolute;
		top: -5px;
		right: -9px;
		font-size: 0.62rem;
		font-weight: 700;
		line-height: 1;
		font-variant-numeric: tabular-nums;
		color: var(--ink-soft);
	}
	.item.current .number {
		color: var(--accent);
	}
	.chevron {
		display: none;
	}
	.item__button:focus-visible {
		outline-offset: -2px;
	}
	.item:hover > .item__button,
	.item.expanded > .item__button {
		color: var(--ink);
	}
	.item.current > .item__button {
		color: var(--accent);
		box-shadow: inset 0 -3px 0 var(--accent);
	}

	.panel {
		display: none;
		position: absolute;
		top: 100%;
		left: 0;
		z-index: 40;
	}
	.item.end .panel {
		left: auto;
		right: 0;
	}
	.item.expanded > .panel {
		display: block;
	}
	@media (min-width: 1101px) {
		/* The wide panel aligns to the content edge instead of its item, so it cannot run off the left of the window. */
		.item.wide {
			position: static;
		}
		.item.wide > .panel {
			right: calc(max(0px, (100% - 84rem) / 2) + 16px);
		}
		.panel {
			display: block;
			visibility: hidden;
			opacity: 0;
			transition:
				opacity 0.12s ease,
				visibility 0s linear;
		}
		.item.expanded > .panel {
			visibility: visible;
			opacity: 1;
		}
	}
	@media (min-width: 1101px) and (hover: hover) {
		/* The delay keeps panels from flashing open while the pointer merely passes over the bar. */
		.item:hover:not(.suppressed) > .panel {
			visibility: visible;
			opacity: 1;
			transition-delay: 0.15s;
		}
		.topnav .item.expanded > .panel {
			transition-delay: 0s;
		}
		/* A panel opened by click gives way to the one under the pointer. */
		.topnav:hover .item.expanded:not(:hover) > .panel {
			visibility: hidden;
			opacity: 0;
		}
	}
	.panel__inner {
		display: grid;
		gap: 6px;
		min-width: 21rem;
		max-height: min(70vh, 40rem);
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 10px;
		background: var(--surface);
		border: 1px solid var(--line);
		border-top: 0;
		border-radius: 0 0 10px 10px;
		box-shadow: var(--shadow-pop);
	}
	.item.wide .panel__inner {
		min-width: 40rem;
	}
	@media (min-width: 1280px) {
		.item.wide .panel__inner {
			min-width: min(60rem, calc(100vw - 2rem));
		}
	}
	.panel__head {
		display: flex;
		align-items: center;
		gap: 10px;
		margin: 0;
		max-width: none;
		padding: 2px 8px 8px;
		border-bottom: 1px solid var(--line);
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--ink);
	}
	.links {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1px;
	}
	.links a {
		display: block;
		padding: 7px 9px;
		border-radius: 7px;
		color: var(--ink);
		font-size: 0.9rem;
		font-weight: 500;
		text-decoration: none;
	}
	.links a:hover {
		background: var(--accent-soft);
	}
	.links a[aria-current='page'] {
		color: var(--accent);
		font-weight: 600;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		padding: 0 9px 6px;
	}
	.links .chips a {
		padding: 2px 7px;
		border: 1px solid var(--line);
		border-radius: 5px;
		font-size: 0.78rem;
		font-variant-numeric: tabular-nums;
	}
	.links .chips a[aria-current='page'] {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--surface);
	}
	.folders {
		display: grid;
		grid-template-columns: repeat(auto-fill,minmax(13rem, 1fr));
		gap: 8px 16px;
	}
	summary.folder {
		cursor: pointer;
	}
	.folder {
		margin: 6px 9px 2px;
		font-size: 0.72rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--ink-soft);
	}

	@media (max-width: 1100px) {
		.topnav {
			display: none;
			order: 10;
			flex-basis: 100%;
			flex-direction: column;
			margin: 0;
			padding-bottom: 8px;
		}
		.topnav.open {
			display: flex;
		}
		.separator {
			display: none;
		}
		.item {
			flex-direction: column;
		}
		.item__button {
			flex-direction: row;
			justify-content: flex-start;
			gap: 10px;
			padding: 0.65rem 0.75rem;
			border-radius: 8px;
			font-size: 0.92rem;
			text-align: left;
		}
		.chevron {
			display: block;
			width: 0.45rem;
			height: 0.45rem;
			margin-left: auto;
			border-right: 2px solid currentColor;
			border-bottom: 2px solid currentColor;
			transform: translateY(-2px) rotate(45deg);
			transition: transform 0.15s ease;
		}
		.item__button[aria-expanded='true'] .chevron {
			transform: translateY(1px) rotate(-135deg);
		}
		.item.current > .item__button {
			box-shadow: inset 3px 0 0 var(--accent);
		}
		.panel {
			position: static;
		}
		.panel__inner,
		.item.wide .panel__inner {
			min-width: 0;
			max-height: none;
			padding: 0 0 8px 2.4rem;
			border: 0;
			box-shadow: none;
			background: none;
		}
		.panel__head {
			display: none;
		}
	}
</style>
