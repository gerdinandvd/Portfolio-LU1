<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import TopNav from '#lib/components/TopNav.svelte';
	import SubNav from '#lib/components/SubNav.svelte';
	import SectionIcon from '#lib/components/SectionIcon.svelte';
	import Search from '#lib/components/Search.svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	let menuOpen = $state(false);
	let menuButton = $state<HTMLButtonElement>();

	afterNavigate(() => {
		menuOpen = false;
	});

	// The pathname is percent-encoded while slugs are stored as written, and the static build serves
	// `/x.html` and `/x/` while slugs have neither.
	function slugFromPath(pathname: string): string {
		let decoded = pathname;
		try {
			decoded = decodeURI(pathname);
		} catch {
			// A malformed URL matches no slug either way.
		}
		return decoded.replace(/\.html$/, '').replace(/(.)\/$/, '$1') || '/';
	}

	// Slugs do not include the base path the site may be served under.
	const home = resolve('/[...slug]', { slug: '' });
	const basePath = home.slice(0, -1);
	const currentSlug = $derived(slugFromPath(page.url.pathname.slice(basePath.length)));

	function closeMenu() {
		menuOpen = false;
		menuButton?.focus();
	}

	function openMenuFromSubnav() {
		menuOpen = true;
		window.scrollTo({ top: 0 });
		menuButton?.focus();
	}

	// On the window, not the document, so this runs after the nav has handled Escape itself.
	function onWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && menuOpen) closeMenu();
	}

	function onWindowClick(event: MouseEvent) {
		if (!menuOpen) return;
		const target = event.target as Element;
		if (target.closest('.topbar, [data-menu-toggle]')) return;
		closeMenu();
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<svelte:window onkeydown={onWindowKeydown} onclick={onWindowClick} />

<a class="skip-link" href="#main">Naar de inhoud</a>

<header class="topbar">
	<div class="topbar__inner">
			<button
				type="button"
				class="button menu-button"
				data-menu-toggle
				aria-expanded={menuOpen}
				aria-controls="topnav"
				bind:this={menuButton}
				onclick={() => (menuOpen = !menuOpen)}>{menuOpen ? 'Sluiten' : 'Inhoud'}</button
			>
		<a class="brand" href={home} title="Naar de leeswijzer"
			><span class="brand__logo"><SectionIcon id="home" size={16} /></span>Portfolio LU1</a
		>
			<Search />
			<ThemeToggle />
			<TopNav navigation={data.navigation} {currentSlug} open={menuOpen} />
	</div>
</header>
<SubNav navigation={data.navigation} {currentSlug} onopenmenu={openMenuFromSubnav} />

<div class="layout">
	{@render children()}
</div>

<style>
	.skip-link {
		position: fixed;
		top: 8px;
		left: 8px;
		z-index: 100;
		padding: 0.5rem 0.9rem;
		border: 1px solid var(--line-strong, var(--line));
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--ink);
		font: 600 0.9rem var(--font-ui);
		text-decoration: none;
		transform: translateY(-200%);
	}
	.skip-link:focus {
		transform: none;
	}
	/* Search and theme toggle precede the nav in the DOM, so the desktop order is restored here. */
	.menu-button {
		order: -3;
	}
	.brand {
		order: -2;
	}
</style>
