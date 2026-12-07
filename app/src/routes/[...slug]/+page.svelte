<script lang="ts">
	import ContentPage from '#lib/components/ContentPage.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.view.slug === '/' ? 'Portfolio LU1' : `${data.view.title} · Portfolio LU1`}</title>
</svelte:head>

<ContentPage view={data.view} />
