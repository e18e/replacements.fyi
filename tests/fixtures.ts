import { test as base, type Page } from '@playwright/test';

export { expect, type Page } from '@playwright/test';

/**
 * Pages are prerendered, so `goto`/`reload` resolve (on `load`) before SvelteKit finishes
 * hydrating: interacting at that point fires events no handler is listening to yet.
 * Wait for the marker set in `src/routes/+layout.svelte` once the app has mounted.
 */
async function wait_for_hydration(page: Page) {
	await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
}

export const test = base.extend({
	page: async ({ page }, use) => {
		const goto = page.goto.bind(page);
		const reload = page.reload.bind(page);

		page.goto = async (...args) => {
			const response = await goto(...args);
			await wait_for_hydration(page);
			return response;
		};

		page.reload = async (...args) => {
			const response = await reload(...args);
			await wait_for_hydration(page);
			return response;
		};

		await use(page);
	}
});
