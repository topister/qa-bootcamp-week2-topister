// import { test, expect } from '@playwright/test';
// import { pathToFileURL } from 'url';
// import path from 'path';

// test('Drill (unfixed): Save shows a message', async ({ page }) => {
//   // __dirname is the folder this test file is in (tests/drill).
//   const fileUrl = pathToFileURL(path.join(__dirname, 'index.html')).href;
//   await page.goto(fileUrl);

//   // The page shows "Saved" after a random 0-1000ms delay.
//   await page.getByRole('button', { name: 'Save' }).click();

//   // The flaw on purpose: a fixed wait is a guess about timing.
//   // 500ms is inside the page's 0-1000ms range, so it ends before the message
//   // appears on roughly half the runs.
//   await page.waitForTimeout(500);

//   // Read the message ONCE. textContent() returns whatever is there now.
//   const message = await page.locator('#status').textContent();

//   // A plain check on a value already read, not a retrying one like toHaveText.
//   expect(message).toBe('Saved');
// });