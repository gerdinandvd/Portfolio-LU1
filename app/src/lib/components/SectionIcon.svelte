<script lang="ts">
	import type { SectionId } from '#lib/domain/model.ts';

	let { id, size = 20 }: { id: SectionId | 'home'; size?: number } = $props();
</script>

<svg class="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
	{#if id === 'home' || id === 'start'}
		<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z" />
	{:else if id === '1'}
		<path d="M4 5h11v8H9l-4 3v-3H4z" />
		<path d="M15 9h5v8h-1v3l-3-3h-4v-2" />
	{:else if id === '2'}
		<circle cx="12" cy="12" r="8" />
		<circle cx="12" cy="12" r="4" />
		<circle cx="12" cy="12" r="0.8" />
	{:else if id === '3'}
		<path d="M4 20h16" />
		<path d="M6 16l4-5 3 3 5-7" />
	{:else if id === '4'}
		<path d="M20 12a8 8 0 0 1-14 5" />
		<path d="M4 12a8 8 0 0 1 14-5" />
		<path d="M18 3v4h-4" />
		<path d="M6 21v-4h4" />
	{:else if id === '5'}
		<path d="M8 8l-4 4 4 4" />
		<path d="M16 8l4 4-4 4" />
		<path d="M13.5 6l-3 12" />
	{:else}
		<path d="M20 11.5 12.2 19.3a5 5 0 0 1-7.1-7.1l8-8a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3" />
	{/if}
</svg>

<style>
	.icon {
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
