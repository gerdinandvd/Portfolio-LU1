<script lang="ts">
	import { onMount } from 'svelte';

	type Theme = 'light' | 'dark';

	// Unknown until mounted: the server cannot see the visitor's system setting.
	let theme = $state<Theme | null>(null);

	function currentTheme(): Theme {
		const chosen = document.documentElement.dataset.theme;
		if (chosen === 'light' || chosen === 'dark') return chosen;
		return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	}

	function toggle() {
		const next = currentTheme() === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = next;
		theme = next;
		try {
			localStorage.setItem('theme', next);
		} catch {
			// Private browsing may block storage; the choice then lasts for this page only.
		}
	}

	onMount(() => {
		theme = currentTheme();
	});
</script>

<button
	type="button"
	class="button theme-button"
	aria-pressed={theme === null ? undefined : theme === 'dark'}
	onclick={toggle}
>
	<svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
		<path
			d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linejoin="round"
		/>
	</svg>
	<span class="theme-label">Donker thema</span>
</button>

<style>
	.theme-button {
		white-space: nowrap;
		/* A minimum width so the header does not shift when the state changes after mount. */
		min-width: 10.5rem;
		justify-content: center;
	}
	.theme-icon {
		display: none;
		width: 1.1rem;
		height: 1.1rem;
	}
	@media (max-width: 640px) {
		.theme-button {
			margin-left: auto;
		}
	}
	@media (max-width: 400px) {
		/* Icon-only keeps the header on one row; the label stays for screen readers. */
		.theme-button {
			min-width: 0;
			position: relative;
		}
		.theme-icon {
			display: block;
		}
		.theme-label {
			position: absolute;
			width: 1px;
			height: 1px;
			margin: -1px;
			padding: 0;
			overflow: hidden;
			clip: rect(0 0 0 0);
			white-space: nowrap;
			border: 0;
		}
	}
</style>
