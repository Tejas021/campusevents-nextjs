import { expect, test, type Page } from '@playwright/test';

const API = process.env.API_URL ?? 'http://localhost:4000';
const SITE = process.env.SITE_URL ?? 'http://site.test';

// One API login per user per worker (the API rate-limits logins), then the JWT goes straight into the cookie jar.
const tokens = new Map<string, Promise<string>>();
const tokenFor = (email: string) => {
  if (!tokens.has(email))
    tokens.set(email, fetch(`${API}/auth/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password: 'password123' }) }).then(async (r) => (await r.json()).token));
  return tokens.get(email)!;
};
const loginAs = async (page: Page, baseURL: string, email: string) =>
  page.context().addCookies([{ name: 'token', value: await tokenFor(email), url: baseURL }]);

const newEvent = (title: string, capacity = 30) => ({ title, description: 'Created by the Playwright test.', category: 'tech', venue: 'Room 1', startsAt: '2030-01-01T10:00:00.000Z', capacity });

test('login ignores a backslash open-redirect target', async ({ page, baseURL }) => {
  await page.goto('/login?next=/%5Cevil.example');
  await page.getByLabel('Email').fill('alice@college.edu');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL(`${baseURL}/events`);
});

for (const from of ['/', '/events']) {
  test(`nav "New event" link opens the form from ${from}`, async ({ page, baseURL }) => {
    await loginAs(page, baseURL!, 'alice@college.edu');
    await page.goto(from);
    await page.getByRole('link', { name: 'New event' }).click();
    await expect(page).toHaveURL(`${baseURL}/events/new`);
    await expect(page.getByLabel('Title')).toBeVisible();
    await expect(page.getByText('Not found')).toHaveCount(0);
  });
}

test('/events/notanid shows not-found', async ({ page }) => {
  await page.goto('/events/notanid');
  await expect(page.getByRole('heading', { name: 'Not found' })).toBeVisible();
});

test('an invalid form keeps what was typed', async ({ page, baseURL }) => {
  await loginAs(page, baseURL!, 'alice@college.edu');
  await page.goto('/events/new');
  await page.getByLabel('Title').fill('Typed title survives');
  await page.getByLabel('Venue').fill('Room 9');
  await page.getByLabel('Description').fill('short'); // too short: the server rejects the form
  await page.getByRole('button', { name: 'Save event' }).click();
  await expect(page.getByText('At least 10 characters')).toBeVisible();
  await expect(page.getByLabel('Title')).toHaveValue('Typed title survives');
  await expect(page.getByLabel('Venue')).toHaveValue('Room 9');
});

test('a missing start time is a validation error', async ({ page, baseURL }) => {
  await loginAs(page, baseURL!, 'alice@college.edu');
  await page.goto('/events/new');
  await page.getByLabel('Title').fill('No date');
  await page.getByLabel('Description').fill('Created by the Playwright test.');
  await page.getByLabel('Venue').fill('Room 1');
  await page.getByRole('button', { name: 'Save event' }).click();
  await expect(page.getByText('Pick a valid date and time')).toBeVisible();
});

test('a non-picsum image URL is a validation error', async ({ page, baseURL }) => {
  await loginAs(page, baseURL!, 'alice@college.edu');
  await page.goto('/events/new');
  await page.getByLabel('Title').fill('Bad image');
  await page.getByLabel('Description').fill('Created by the Playwright test.');
  await page.getByLabel('Venue').fill('Room 1');
  await page.getByLabel('Starts at (UTC)').fill('2030-01-01T10:00');
  await page.getByLabel('Image URL (optional)').fill('https://example.com/cat.png');
  await page.getByRole('button', { name: 'Save event' }).click();
  await expect(page.getByText('Use an https://picsum.photos image')).toBeVisible();
  await expect(page).toHaveURL(/\/events\/new$/);
});

test('RSVP on a full event shows "Event is full"', async ({ page, baseURL }) => {
  const alice = { authorization: `Bearer ${await tokenFor('alice@college.edu')}`, 'content-type': 'application/json' };
  const created = await (await fetch(`${API}/events`, { method: 'POST', headers: alice, body: JSON.stringify(newEvent(`Full ${Date.now()}`, 1)) })).json();
  try {
    await fetch(`${API}/events/${created._id}/rsvp`, { method: 'POST', headers: alice }); // alice takes the only seat
    await loginAs(page, baseURL!, 'bob@college.edu');
    await page.goto(`/events/${created._id}`);
    await page.getByRole('button', { name: 'RSVP' }).click();
    await expect(page.getByText('Event is full')).toBeVisible();
  } finally {
    await fetch(`${API}/events/${created._id}`, { method: 'DELETE', headers: alice });
  }
});

test('Open Graph URLs are absolute, built from SITE_URL (metadataBase)', async ({ page, request }) => {
  const { events } = await (await request.get(`${API}/events`)).json();
  await page.goto(`/events/${events[0]._id}`);
  const og = await page.locator('meta[property="og:image"]').first().getAttribute('content');
  expect(og).toMatch(new RegExp(`^${SITE.replace(/[.]/g, '\\.')}/`));
});
