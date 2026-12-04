import { expect, test } from '@playwright/test';

test.describe('Offline website experience (Service Worker)', () => {
  test('keeps helplines, SOS sheet (112/14416), and breathing exercise working offline', async ({
    context,
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => {
      pageErrors.push(error.message);
    });

    await page.goto('/');
    await expect(page.getByText(/Emergency.*112/i).first()).toBeVisible();

    // Wait until service worker is active and controlling the page.
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    await page.reload();
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));

    // Switch browser context offline.
    await context.setOffline(true);

    // Offline status banner appears without hiding SOS.
    await expect(page.getByText(/Offline — showing saved numbers/i)).toBeVisible();

    // Open SOS sheet offline and confirm 112 + Tele-MANAS 14416 actions.
    await page.getByRole('button', { name: /Open emergency SOS support options/i }).click();
    const sosDialog = page.getByRole('dialog');
    await expect(sosDialog).toBeVisible();
    await expect(sosDialog.getByRole('link', { name: /Call 112/i })).toHaveAttribute(
      'href',
      'tel:112',
    );
    await expect(sosDialog.getByRole('link', { name: /Tele-MANAS 14416/i })).toHaveAttribute(
      'href',
      'tel:14416',
    );
    await page.keyboard.press('Escape');
    await expect(sosDialog).toBeHidden();

    // Hard reload while offline verifies service worker navigation cache + shell fallback.
    await page.goto('/helplines');
    await expect(page.getByText(/Offline — showing saved numbers/i)).toBeVisible();
    await expect(page.getByRole('heading', { name: /Verified Helplines/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Call 14416/i })).toHaveAttribute(
      'href',
      'tel:14416',
    );
    await expect(page.getByRole('link', { name: /Call 1800-599-0019/i })).toHaveAttribute(
      'href',
      'tel:18005990019',
    );

    // Navigate to breathing tool offline and start a session.
    await page.goto('/breathe');
    await expect(
      page.getByRole('button', { name: /Open emergency SOS support options/i }),
    ).toBeVisible();
    await page.getByRole('button', { name: /^Start$/i }).click();
    await expect(page.getByRole('button', { name: /Pause/i })).toBeVisible();

    expect(pageErrors).toEqual([]);
  });
});
