import { defineConfig } from '@playwright/test';

export default defineConfig({
	webServer: {
		command: 'pnpm run build --mode e2e && pnpm run preview',
		env: { APP_ORIGIN: 'http://localhost:4173' },
		port: 4173
	},
	testMatch: '**/*.e2e.{ts,js}'
});
