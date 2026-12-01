import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// SvelteKit's default build ID is the time its module loads. On Windows, some
// terminals make it load twice (as D:/ and d:/), so the page and its JavaScript
// get different IDs and the site doesn't start. Both copies share this one.
const shared = globalThis as { buildId?: string };
shared.buildId ??= Date.now().toString();

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) => filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			version: { name: shared.buildId }
		})
	]
});
