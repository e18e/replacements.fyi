import { createMultiMatcher } from '@remix-run/route-pattern/match';

export const matcher =
	createMultiMatcher<(options: Record<string, string | undefined>) => Response>();

const packages: Record<string, Record<string, unknown>> = {
	'preactjs/preact/package.json': {
		name: 'preact',
		dependencies: {
			'@preact/signals': '^2.0.0'
		}
	},
	'sveltejs/svelte/package.json': {
		name: 'svelte',
		dependencies: {
			'magic-string': '^2.0.0'
		}
	},
	'sveltejs/svelte/packages/package.json': {
		name: 'svelte-packages-folder',
		dependencies: {
			'@sveltejs/adapter-auto': '^7.0.0',
			'@sveltejs/kit': '^2.0.0',
			'@sveltejs/vite-plugin-svelte': '^7.0.0'
		}
	},
	'sveltejs/svelte/packages/svelte/package.json': {
		name: 'svelte-package',
		dependencies: {
			'@sveltejs/package': '^2.0.0',
			vite: '^8.0.0'
		}
	},
	'sveltejs/svelte/packages/svelte/src/package.json': {
		name: 'svelte-src-folder',
		dependencies: {
			'@sveltejs/acorn-typescript': '^1.0.0',
			esrap: '^2.0.0',
			zimmerframe: '^1.0.0',
			clsx: '^2.0.0'
		}
	},
	// not in `repo_default_branches`, so looking up the repo fails
	'unknown/repo/package.json': {
		name: 'unknown-repo',
		dependencies: {
			'body-parser': '^2.2.1'
		}
	},
	// looking up this repo throws, like a network error
	'unreachable/repo/package.json': {
		name: 'unreachable-repo',
		dependencies: {
			'body-parser': '^2.2.1'
		}
	},
	'expressjs/express/package.json': {
		name: 'express',
		dependencies: {
			'body-parser': '^2.2.1'
		}
	},
	'expressjs/express/packages/package.json': {
		name: 'express-packages-folder',
		dependencies: {
			debug: '^4.4.0',
			qs: '^6.14.2',
			'body-parser': '^2.2.1'
		}
	},
	'expressjs/express/packages/router/package.json': {
		name: 'express-router',
		dependencies: {
			'body-parser': '^2.2.1',
			debug: '^4.4.0'
		}
	},
	'expressjs/express/packages/router/src/package.json': {
		name: 'express-router-src',
		dependencies: {
			'body-parser': '^2.2.1',
			debug: '^4.4.0',
			qs: '^6.14.2',
			depd: '^2.0.0'
		}
	}
};

const repo_default_branches: Record<string, string> = {
	'preactjs/preact': 'master',
	'sveltejs/svelte': 'main',
	'expressjs/express': 'main'
};

matcher.add('https://api.github.com/repos/:owner/:repo', (params) => {
	// GitHub ignores the casing of the URL and always responds with the canonical name
	const full_name = `${params.owner}/${params.repo}`.toLowerCase();
	if (full_name === 'unreachable/repo') throw new TypeError('fetch failed');

	const default_branch = repo_default_branches[full_name];
	if (default_branch) return Response.json({ default_branch, full_name });

	return new Response('Not found', { status: 404 });
});

matcher.add('https://raw.githubusercontent.com/:owner/:repo/:branch/*path', (params) => {
	if (`${params.owner}/${params.repo}/${params.path}` === 'invalid/package-json/package.json') {
		return new Response('{ "dependencies": {');
	}

	const package_json = packages[`${params.owner}/${params.repo}`.toLowerCase() + `/${params.path}`];
	if (package_json) return new Response(JSON.stringify(package_json));

	return new Response('Not found', { status: 404 });
});
