<script lang="ts">
	import type { NavSection } from '#lib/domain/model.ts';
	import { findCurrentSection, isEntryActive, shortTitle, splitSeriesLabels } from '#lib/domain/current-page.ts';
	import { sectionHeading } from '#lib/domain/sections.ts';
	import SectionIcon from './SectionIcon.svelte';

	let {
		navigation,
		currentSlug,
		onopenmenu
	}: { navigation: NavSection[]; currentSlug: string; onopenmenu: () => void } = $props();

	const section = $derived(findCurrentSection(navigation, currentSlug));

	// The appendix has only folders, and a folder is reached through its first page.
	const links = $derived(
		section
			? [
					...section.entries.map((entry) => ({
						title: shortTitle(entry.title),
						href: entry.href,
						active: isEntryActive(entry, currentSlug)
					})),
					...section.folders.map((folder) => ({
						title: folder.name,
						href: folder.entries[0].href,
						active: folder.entries.some((entry) => isEntryActive(entry, currentSlug))
					}))
				]
			: []
	);

	const series = $derived.by(() => {
		const entry = section?.entries.find((candidate) => candidate.series && isEntryActive(candidate, currentSlug));
		if (!entry?.series) return null;
		const { prefix, items } = splitSeriesLabels(entry.series.map((link) => link.label));
		return {
			name: entry.title,
			prefix,
			items: entry.series.map((link, index) => ({ label: items[index], href: link.href, current: link.href === currentSlug }))
		};
	});

	// On a narrow screen the bars scroll sideways; the current page would otherwise often be out of view.
	// Taking the slug makes the attachment run again after every navigation.
	function revealCurrent(node: HTMLElement, _slug: string) {
		const current = node.querySelector<HTMLElement>('[aria-current]');
		if (!current) return;
		const hidden = current.offsetLeft < node.scrollLeft || current.offsetLeft + current.offsetWidth > node.scrollLeft + node.clientWidth;
		if (hidden) node.scrollLeft = Math.max(0, current.offsetLeft - node.clientWidth / 2);
	}

	// The scrollbar is hidden, so a fade at the edge is the only sign that more is out of view.
	function fadeEdges(node: HTMLElement) {
		function update() {
			node.dataset.fadeStart = String(node.scrollLeft > 1);
			node.dataset.fadeEnd = String(node.scrollLeft + node.clientWidth < node.scrollWidth - 1);
		}
		update();
		node.addEventListener('scroll', update, { passive: true });
		const observer = new ResizeObserver(update);
		observer.observe(node);
		return () => {
			node.removeEventListener('scroll', update);
			observer.disconnect();
		};
	}
</script>

{#if section && section.id !== 'start'}
	<nav class="subnav" aria-label={section.label}>
		<div class="subnav__inner">
			<div class="scroller" {@attach fadeEdges} {@attach (node) => revealCurrent(node, currentSlug)}>
				<span class="title">
					<SectionIcon id={section.id} size={18} /><span class="title__text">{sectionHeading(section)}</span>
				</span>
				{#each links as link (link.href)}
					<a href={link.href} aria-current={link.active ? 'page' : undefined}>{link.title}</a>
				{/each}
			</div>
			{#if series}
				<div class="series" role="group" aria-label={series.name} {@attach fadeEdges} {@attach (node) => revealCurrent(node, currentSlug)}>
					{#if series.prefix}<span class="series__prefix">{series.prefix}</span>{/if}
					{#each series.items as item (item.href)}
						<a href={item.href} aria-current={item.current ? 'page' : undefined}>{item.label}</a>
					{/each}
				</div>
			{/if}
			<button type="button" class="menu" data-menu-toggle onclick={onopenmenu}>Inhoud</button>
		</div>
	</nav>
{/if}

<style>
	.subnav {
		position: sticky;
		top: 0;
		z-index: 20;
		background: color-mix(in srgb, var(--surface) 94%, transparent);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--line);
		font-family: var(--font-ui);
	}
	.subnav__inner {
		display: flex;
		align-items: stretch;
		height: var(--subnav-height);
		max-width: 84rem;
		margin: 0 auto;
		padding-inline: var(--gutter-inline);
	}
	.scroller,
	.series {
		display: flex;
		align-items: stretch;
		gap: 2px;
		overflow-x: auto;
		scrollbar-width: none;
		--fade-start: 0px;
		--fade-end: 0px;
		mask-image: linear-gradient(to right, transparent, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent);
	}
	.scroller[data-fade-start='true'],
	.series[data-fade-start='true'] {
		--fade-start: 1.5rem;
	}
	.scroller[data-fade-end='true'],
	.series[data-fade-end='true'] {
		--fade-end: 1.5rem;
	}
	.scroller {
		flex: 1 1 auto;
		min-width: 0;
	}
	.title {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-right: 14px;
		color: var(--accent);
		font-size: 0.76rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		white-space: nowrap;
	}
	a {
		display: flex;
		align-items: center;
		padding: 0 10px;
		color: var(--ink-soft);
		font-size: 0.88rem;
		text-decoration: none;
		white-space: nowrap;
	}
	/* The scroll container would clip an outset ring. */
	a:focus-visible,
	.menu:focus-visible {
		outline-offset: -2px;
	}
	a:hover {
		color: var(--ink);
	}
	a[aria-current='page'] {
		color: var(--ink);
		font-weight: 600;
		box-shadow: inset 0 -2px 0 var(--accent);
	}
	.series {
		flex: none;
		align-items: center;
		gap: 3px;
		padding-left: 18px;
		color: var(--ink-soft);
		font-size: 0.78rem;
		white-space: nowrap;
	}
	.series__prefix {
		margin-right: 6px;
	}
	.series a {
		justify-content: center;
		padding: 4px 7px;
		border-radius: 5px;
		font-size: 0.82rem;
		font-variant-numeric: tabular-nums;
	}
	.series a:hover {
		background: var(--sunken);
	}
	.series a[aria-current='page'] {
		background: var(--accent);
		color: var(--surface);
		box-shadow: none;
	}
	.menu {
		display: none;
		align-self: center;
		margin-left: 8px;
		padding: 0.3rem 0.7rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--ink);
		font: 500 0.8rem var(--font-ui);
		cursor: pointer;
	}

	@media (pointer: coarse) {
		.series {
			gap: 4px;
		}
		.series a {
			min-width: 2.5rem;
			min-height: 2.5rem;
		}
	}

	/* Below this the chapter title no longer fits next to the links; the icon identifies the chapter. */
	@media (max-width: 1180px) {
		.title {
			margin-right: 6px;
		}
		.title__text {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}
	@media (max-width: 1100px) {
		.menu {
			display: inline-block;
		}
	}
	@media (max-width: 640px) {
		.subnav__inner {
			flex-wrap: wrap;
			height: auto;
		}
		.scroller {
			height: var(--subnav-height);
		}
		.series {
			order: 1;
			flex: 1 0 100%;
			height: var(--subnav-height);
			padding-left: 0;
			border-top: 1px solid var(--line);
		}
	}
</style>
