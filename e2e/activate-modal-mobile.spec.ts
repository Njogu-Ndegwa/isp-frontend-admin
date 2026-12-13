import { expect, test, type Page, type Route } from '@playwright/test';

// Regression for 2026-12-12: on a phone, the Activate dialog opened from the
// customer page ("Connection & devices" card) was trapped inside the card -
// a transform on the card made it the containing block of the fixed overlay
// and its overflow:hidden clipped the dialog, so the Activate button was
// unreachable and taps landed on the page behind. The dialog now portals to
// <body>. Run against a production build too (E2E_PRODUCTION=1): the trap
// came from the CSS optimizer, which the dev server does not run.

const OWNER = { id: 7, email: 'owner@bitwave.test', role: 'reseller', organization_name: 'FastNet ISP', subscription_status: 'active' };
const ROUTER = { id: 22, name: 'Fibre Router' };
const PLAN = { id: 2, name: 'Gold Monthly', price: 2500, connection_type: 'pppoe', duration_value: 30, duration_unit: 'days' };
const CUSTOMER = {
  id: 301, name: 'Brian Lapsed', phone: '+254700000301', mac_address: '', status: 'inactive', expiry: null,
  connection_type: 'pppoe', pppoe_username: 'brian-fibre', account_number: 'PP301', plan: PLAN, plan_id: 2,
  router: ROUTER, router_id: ROUTER.id,
};

function json(route: Route, body: unknown, status = 200) {
  return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
}

async function setup(page: Page, activations: Record<string, unknown>[]) {
  await page.addInitScript(`
    localStorage.removeItem('demo_mode');
    localStorage.setItem('auth_token', 'test-token');
    localStorage.setItem('auth_user', ${JSON.stringify(JSON.stringify(OWNER))});
  `);
  await page.route('**/_vercel/insights/script.js', (route) => route.fulfill({ contentType: 'application/javascript', body: '' }));
  await page.route('**/api/**', async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    if (path.endsWith('/staff/me')) return json(route, {}, 404);
    if (path.endsWith('/activate-pppoe') && req.method() === 'POST') {
      activations.push({ path, ...(req.postDataJSON() as Record<string, unknown>) });
      return json(route, { success: true, status: 'active', expiry: '2099-01-01T00:00:00', payment_recorded: true, provision_result: 'ok', changes: [] });
    }
    if (path.endsWith('/presence')) {
      return json(route, {
        customer: { id: 301, pppoe_username: 'brian-fibre', plan_speed: '10M/10M' },
        router: { id: ROUTER.id, name: ROUTER.name },
        verdict: { code: 'missing_from_mikrotik', message: 'Not on router' },
        mikrotik: { present_on_router: false, active_sessions: [] },
      });
    }
    if (path.endsWith('/customers/301')) return json(route, CUSTOMER);
    if (path.includes('/installation-charges')) return json(route, { charges: [], next_offset: null, can_create: false });
    if (path.endsWith('/payment-methods')) return json(route, []);
    if (path.endsWith('/usage/timeline')) {
      return json(route, { points: [], total_mb: 0, window_start: '2026-12-01', window_end: '2026-12-12', granularity: 'day' });
    }
    if (path.endsWith('/usage')) return json(route, { customer_id: 301, connection_type: 'pppoe', plan_name: PLAN.name, plan_data_cap_mb: null, period: null, live: null });
    if (path.endsWith('/usage/history') || path.endsWith('/mpesa/transactions')) return json(route, []);
    if (path.endsWith('/payment-summary')) return json(route, {}, 404);
    if (path.endsWith('/plans')) return json(route, [PLAN]);
    if (path.endsWith('/routers')) return json(route, [ROUTER]);
    if (path.endsWith('/messaging/inbox')) return json(route, { unread: 0, messages: [] });
    return json(route, {});
  });
}

for (const viewport of [{ width: 390, height: 844 }, { width: 390, height: 560 }]) {
  test(`customer-page Activate dialog covers the screen and submits at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize(viewport);
    const activations: Record<string, unknown>[] = [];
    await setup(page, activations);
    await page.goto('/customers/301', { waitUntil: 'domcontentloaded' });

    await page.getByTestId('pppoe-not-active-activate').click({ timeout: 30_000 });
    const dialog = page.getByTestId('activate-modal');
    await expect(dialog).toBeVisible();

    // The overlay is a child of <body> and fills the viewport, not the card.
    const overlay = dialog.locator('xpath=..');
    expect(await overlay.evaluate((el) => el.parentElement === document.body)).toBe(true);
    const box = await overlay.boundingBox();
    expect(box).toEqual({ x: 0, y: 0, width: viewport.width, height: viewport.height });

    // The dialog fits the viewport (it scrolls inside itself when it can't).
    const dBox = (await dialog.boundingBox())!;
    expect(dBox.y).toBeGreaterThanOrEqual(0);
    expect(dBox.y + dBox.height).toBeLessThanOrEqual(viewport.height + 0.5);

    // A real tap at the button's centre hits the button, not the page behind.
    const activate = dialog.getByRole('button', { name: 'Activate', exact: true });
    await activate.scrollIntoViewIfNeeded();
    const b = (await activate.boundingBox())!;
    expect(b.y + b.height).toBeLessThanOrEqual(viewport.height);
    const hit = await page.evaluate(([x, y]) => {
      const el = document.elementFromPoint(x, y);
      return el?.closest('button')?.textContent?.trim() ?? el?.tagName;
    }, [b.x + b.width / 2, b.y + b.height / 2]);
    expect(hit).toBe('Activate');
    await page.screenshot({ path: test.info().outputPath('activate-dialog.png') });
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);

    await expect(page.getByText('Brian Lapsed activated successfully')).toBeVisible();
    expect(activations).toEqual([expect.objectContaining({ path: '/api/customers/301/activate-pppoe', payment_method: 'cash' })]);
    expect(errors).toEqual([]);
  });
}
