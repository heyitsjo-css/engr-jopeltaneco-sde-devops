import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('portfolio loads and exposes all independent products', async ({ page }) => {
  await page.goto('/engr-jopeltaneco-sde-devops/');
  await expect(page.getByRole('heading', { name: /Jopel Taneco/i })).toBeVisible();
  for (const name of ['TRACEFORGE', 'VULNSCOPE', 'PIPELINE CONTROL', 'POLYGLOT LAB']) {
    const link = page.getByRole('link', { name: new RegExp(name, 'i') });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /\/engr-jopeltaneco-sde-devops\/apps\//);
  }
});

test('editorial destinations load and architecture interaction works', async ({ page }) => {
  await page.goto('/engr-jopeltaneco-sde-devops/architecture');
  await expect(page.getByRole('heading', { name: /Architecture Studio/i })).toBeVisible();
  await page.getByRole('tab', { name: 'SECURITY VIEW' }).click();
  await page.getByRole('button', { name: /VULNSCOPE/i }).click();
  await expect(page.locator('.architecture-inspector')).toContainText('No arbitrary file execution');
});

test('project discovery filters evidence-led case studies', async ({ page }) => {
  await page.goto('/engr-jopeltaneco-sde-devops/projects');
  await page.locator('input[placeholder*="Search"]').fill('StoreSync');
  await expect(page.locator('.filter-count')).toHaveText('1 project shown');
  await expect(page.locator('.inventory-row')).toContainText('StoreSync');
});

test('interactive engineering walkthroughs expose decision stages', async ({ page }) => {
  await page.goto('/engr-jopeltaneco-sde-devops/walkthroughs');
  await page.getByRole('tab', { name: 'Reroute AI decision governance' }).click();
  await page.getByRole('button', { name: /HUMAN APPROVAL/i }).click();
  await expect(page.locator('.walkthrough-detail')).toContainText('duty-manager approval');
});

test('TRACEFORGE filters metrics and searches traces', async ({ page }) => {
  await page.goto('/apps/traceforge/index.html');
  await expect(page.getByRole('heading', { name: /Trace the impact/i })).toBeVisible();
  await page.locator('#range').selectOption('1h');
  await expect(page.locator('#metric-context')).toContainText('1H');
  await page.locator('#trace-search').fill('checkout');
  await expect(page.locator('#trace-list')).toContainText('checkout');
});

test('VULNSCOPE rejects malformed SBOM input', async ({ page }) => {
  await page.goto('/apps/vulnscope/index.html');
  await expect(page.getByRole('heading', { name: /Know the dependency/i })).toBeVisible();
  await page.locator('#sbom').setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{}') });
  await expect(page.locator('#scan-state')).toHaveText('SCAN FAILED');
});

test('PIPELINE CONTROL inspects stages and demonstration mode', async ({ page }) => {
  await page.goto('/apps/pipeline-control/index.html');
  await expect(page.getByRole('heading', { name: /Release flow/i })).toBeVisible();
  await page.locator('[data-stage="4"]').click();
  await expect(page.locator('#stage-detail')).toContainText('SAST');
  await page.locator('#demo').click();
  await expect(page.locator('#connection-state')).toHaveText('DEMONSTRATION DATA');
});

test('POLYGLOT LAB executes a bounded sorting demonstration', async ({ page }) => {
  await page.goto('/apps/polyglot-lab/index.html');
  await expect(page.getByRole('heading', { name: /Compare ideas/i })).toBeVisible();
  await page.locator('#sort-run').click();
  await expect(page.locator('#sort-output i').first()).toBeVisible();
});

test('portfolio remains within a mobile viewport and exposes keyboard links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/engr-jopeltaneco-sde-devops/');
  await page.keyboard.press('Tab');
  await expect(page.locator('a:focus')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test('independent applications remain within a 375px viewport', async ({ page }) => {
  for (const path of [
    '/engr-jopeltaneco-sde-devops/apps/traceforge/index.html',
    '/engr-jopeltaneco-sde-devops/apps/vulnscope/index.html',
    '/engr-jopeltaneco-sde-devops/apps/pipeline-control/index.html',
    '/engr-jopeltaneco-sde-devops/apps/polyglot-lab/index.html',
  ]) {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
});

test('production shell exposes measured resource timing', async ({ page }) => {
  await page.goto('/engr-jopeltaneco-sde-devops/');
  await page.waitForLoadState('networkidle');
  const timing = await page.evaluate(() => ({
    domContentLoaded:
      (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)
        ?.domContentLoadedEventEnd ?? 0,
    resourceCount: performance.getEntriesByType('resource').length,
    transferBytes: performance
      .getEntriesByType('resource')
      .reduce((sum, entry) => sum + (entry as PerformanceResourceTiming).transferSize, 0),
  }));
  console.log(`Performance timing: ${JSON.stringify(timing)}`);
  expect(timing.domContentLoaded).toBeGreaterThanOrEqual(0);
  expect(timing.resourceCount).toBeGreaterThan(0);
});

test('captures responsive redesign evidence', async ({ page }) => {
  for (const width of [1440, 1280, 768, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.goto('/engr-jopeltaneco-sde-devops/');
    await page.screenshot({
      path: `docs/screenshots/home-${width}.png`,
      fullPage: true,
    });
  }
});

test('automated accessibility audit covers all five experiences', async ({ page }) => {
  const paths = [
    '/engr-jopeltaneco-sde-devops/',
    '/engr-jopeltaneco-sde-devops/apps/traceforge/index.html',
    '/engr-jopeltaneco-sde-devops/apps/vulnscope/index.html',
    '/engr-jopeltaneco-sde-devops/apps/pipeline-control/index.html',
    '/engr-jopeltaneco-sde-devops/apps/polyglot-lab/index.html',
  ];
  const violations = [];
  for (const path of paths) {
    await page.goto(path);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    violations.push({
      path,
      count: result.violations.length,
      violations: result.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.length,
        targets: violation.nodes.map((node) => node.target),
        summaries: violation.nodes.map((node) => node.failureSummary),
      })),
    });
  }
  console.log(`Accessibility audit: ${JSON.stringify(violations)}`);
  expect(violations.every((entry) => entry.count === 0)).toBe(true);
});
