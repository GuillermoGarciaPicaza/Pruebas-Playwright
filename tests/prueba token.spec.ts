import { test, expect } from '@playwright/test';

test('Check if GITHUB_TOKEN is loaded', async () => {
  console.log('Token value:', process.env.GITHUB_TOKEN);

  expect(process.env.GITHUB_TOKEN).toBeDefined();
  expect(process.env.GITHUB_TOKEN?.length).toBeGreaterThan(0);
});