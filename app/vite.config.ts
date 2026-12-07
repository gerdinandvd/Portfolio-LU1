import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Our own components use runes only; libraries keep the mode they were written in.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Every URL is prerendered, so the site is a folder of HTML files. A build with real names
			// goes to its own folder so it cannot be mistaken for the public one.
			adapter: adapter({
				strict: true,
				pages: process.env.PORTFOLIO_REAL_NAMES === '1' ? 'build-real-names' : 'build'
			})
		})
	]
});
