import { defineConfig } from '@playwright/test';

export default defineConfig({
	webServer: {
		command: 'CLOUDFLARE_ENV=test pnpm run build && pnpm run preview',
		env: { APP_ORIGIN: 'http://localhost:8787' },
		port: 8787
	},
	testMatch: '**/*.e2e.{ts,js}'
});
