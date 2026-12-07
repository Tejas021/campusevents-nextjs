import { expect, test } from '@playwright/test';

test('login, create an event, find it in the list, RSVP', async ({ page }) => {
  const title = `E2E meetup ${Date.now()}`;

  // Logged-out users are sent to /login by proxy.ts
  await page.goto('/events/new');
  await expect(page).toHaveURL(/\/login\?next=%2Fevents%2Fnew/);

  await page.getByLabel('Email').fill('alice@college.edu');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL('/events/new'); // sent back where we came from

  await page.getByLabel('Title').fill(title);
  await page.getByLabel('Description').fill('Created by the Playwright test.');
  await page.getByLabel('Venue').fill('Room 1');
  await page.getByLabel('Starts at (UTC)').fill('2030-01-01T10:00');
  await page.getByRole('button', { name: 'Save event' }).click();
  await expect(page.getByRole('heading', { name: title })).toBeVisible();

  // It appears in the (cached) list, so updateTag('events') worked
  await page.goto(`/events?q=${encodeURIComponent(title)}`);
  await page.getByRole('link', { name: title }).click();

  // Clicking inside the app opens the intercepted quick view (app/@modal), not the full page
  await expect(page.getByRole('dialog')).toContainText(title);
  await page.getByRole('link', { name: 'Open full page' }).click();

  await expect(page.getByText('0 / 30 going')).toBeVisible();
  await page.getByRole('button', { name: 'RSVP' }).click();
  await expect(page.getByText('1 / 30 going')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cancel RSVP' })).toBeVisible();

  // Clean up so the test can be re-run
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page).toHaveURL('/events');
});

test('non-owner gets forbidden on edit', async ({ page, request }) => {
  const { events } = await (await request.get(`${process.env.API_URL ?? 'http://localhost:4000'}/events`)).json();
  const alices = events.find((e: { createdBy: { name: string } }) => e.createdBy.name === 'Alice');
  await page.goto('/login');
  await page.getByLabel('Email').fill('bob@college.edu');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL('/events');
  await page.goto(`/events/${alices._id}/edit`);
  await expect(page.getByText('Only the organiser can edit this event.')).toBeVisible();
});
