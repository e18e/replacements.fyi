import { bindings, defineConfig } from 'cf/config';

export default defineConfig((ctx) => ({
	worker: {
		name: ctx.mode === 'e2e' ? 'module-replacements-app-test' : 'module-replacements-app',
		compatibilityDate: '2026-04-19',
		compatibilityFlags: ['nodejs_compat'],
		workersDev: true,
		previewUrls: true,
		observability: {
			enabled: false
		},
		env: {
			ASSETS: bindings.assets(),
			...(ctx.mode === 'e2e' ? { PLAYWRIGHT_TEST: bindings.text('1') } : {})
		}
	}
}));
