<script lang="ts" module>
	export type VersionMode = number | 'side-by-side';
</script>

<script lang="ts">
	import type { Version } from '#lib/domain/model.ts';

	let {
		versions,
		mode,
		onselect
	}: { versions: Version[]; mode: VersionMode; onselect: (mode: VersionMode) => void } = $props();
</script>

<div class={['versions', { 'versions--side-by-side': mode === 'side-by-side' }]}>
	<div class="tabs" role="group" aria-label="Versie">
		{#each versions as version, i (i)}
			<button type="button" class="tab" aria-pressed={mode === i} onclick={() => onselect(i)}>{version.label}</button>
		{/each}
		<button
			type="button"
			class="tab tab--side-by-side"
			aria-pressed={mode === 'side-by-side'}
			onclick={() => onselect('side-by-side')}>Naast elkaar</button
		>
	</div>
	<div class="versions__panels">
		{#each versions as version, i (i)}
			<section class="version" data-version={i} hidden={mode !== 'side-by-side' && mode !== i}>
				{@html version.html}
			</section>
		{/each}
	</div>
</div>

<style>
	.versions {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-4);
	}
	.tabs {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 2px;
		padding: 3px;
		border: 1px solid var(--line-strong);
		border-radius: 9px;
		background: var(--paper);
		width: fit-content;
		max-width: 100%;
	}
	.tab {
		font: inherit;
		font-family: var(--font-ui);
		font-size: 0.86rem;
		font-weight: 500;
		padding: 0.4rem 0.8rem;
		border: 0;
		border-radius: 7px;
		background: none;
		color: var(--ink-soft);
		cursor: pointer;
	}
	.tab:hover {
		color: var(--ink);
	}
	.tab[aria-pressed='true'] {
		background: var(--surface);
		color: var(--ink);
		font-weight: 600;
		box-shadow:
			inset 0 -2px 0 var(--accent),
			0 1px 3px rgb(16 24 40 / 0.14),
			0 0 0 1px var(--line);
	}
	.version > :global(* + *) {
		margin-top: 0.9em;
	}
	.version[hidden] {
		display: none;
	}
	.versions--side-by-side .versions__panels {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
		grid-auto-flow: column;
		gap: var(--space-5);
	}
	.versions--side-by-side .version {
		font-size: 0.95rem;
		min-width: 0;
	}
	.versions--side-by-side .version + .version {
		border-left: 1px solid var(--line);
		padding-left: var(--space-5);
	}
	.version > :global(h2:first-child) {
		margin-top: 0;
	}

	@media (max-width: 780px) {
		/* Side by side does not fit on narrow screens; an active mode is shown stacked below. */
		.tab--side-by-side {
			display: none;
		}
		.versions--side-by-side .versions__panels {
			grid-auto-flow: row;
			grid-template-columns: minmax(0, 1fr);
		}
		.versions--side-by-side .version + .version {
			border-left: 0;
			padding-left: 0;
			border-top: 1px solid var(--line);
			padding-top: var(--space-4);
		}
	}
</style>
