import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const storybook = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006/';

test('host dark surface roles cross fwc-theme boundaries without changing light scopes', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ colorScheme: 'light' });
    await page.goto(new URL('iframe.html?id=person-avatar--default&viewMode=story', storybook).href);
    await page.waitForFunction(() => customElements.get('fwc-theme'));

    const { stock, custom, darkTokens } = await page.evaluate(async () => {
      const fixture = document.createElement('section');
      fixture.id = 'host-palette-test';
      document.body.append(fixture);

      const theme = (parent, scheme) => {
        const element = document.createElement('fwc-theme');
        if (scheme) element.setAttribute('color-scheme', scheme);
        parent.append(element);
        return element;
      };
      const outerDark = theme(fixture, 'dark');
      const inheritedDark = theme(outerDark);
      const light = theme(inheritedDark, 'light');
      const darkIsland = theme(light, 'dark');
      const islandChild = theme(darkIsland);
      const scopes = { outerDark, inheritedDark, light, darkIsland, islandChild };
      await Promise.all(Object.values(scopes).map((element) => element.updateComplete));

      const tokens = (element, names) => {
        const style = getComputedStyle(element);
        return names.map((name) => style.getPropertyValue(`--eds-color-${name}`).trim());
      };
      const readScopes = () =>
        Object.fromEntries(
          Object.entries(scopes).map(([name, element]) => [
            name,
            tokens(element, ['bg-neutral-canvas', 'bg-neutral-surface', 'bg-floating']),
          ]),
        );
      const stock = readScopes();
      const darkTokens = tokens(outerDark, ['accent-2', 'accent-3', 'accent-4']);

      // Use distinct EDS tokens instead of copying the host application's palette into this fixture.
      const overrides = document.createElement('style');
      overrides.textContent = `
        #host-palette-test [data-color-scheme="dark"] {
          --eds-color-neutral-1: var(--eds-color-accent-2);
          --eds-color-neutral-2: var(--eds-color-accent-3);
          --eds-color-bg-neutral-canvas: var(--eds-color-neutral-1);
          --eds-color-bg-neutral-surface: var(--eds-color-neutral-2);
          --eds-color-bg-floating: var(--eds-color-accent-4);
        }
      `;
      document.head.append(overrides);
      return { stock, custom: readScopes(), darkTokens };
    });

    assert.ok(darkTokens.every(Boolean), 'expected the EDS stylesheet to be loaded');
    assert.notDeepEqual(darkTokens, stock.outerDark);
    for (const scope of ['outerDark', 'inheritedDark', 'darkIsland', 'islandChild']) {
      assert.deepEqual(custom[scope], darkTokens, scope);
    }
    assert.notDeepEqual(stock.light, stock.outerDark);
    assert.deepEqual(custom.light, stock.light);
  } finally {
    await browser.close();
  }
});
