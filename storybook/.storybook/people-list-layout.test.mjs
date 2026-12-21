import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { after, before, test } from 'node:test';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const source = readFileSync(
  new URL('../../packages/people/src/components/list/element.css.ts', import.meta.url),
  'utf8',
);
const template = readFileSync(
  new URL('../../packages/people/src/components/list/element.ts', import.meta.url),
  'utf8',
);
const baseTableSource = readFileSync(
  new URL('../../packages/people/src/components/base/element.css.ts', import.meta.url),
  'utf8',
);
// Exercise the production layout CSS without importing Lit or fetching person data.
// Theme interpolations only supply colours, which do not affect these geometry assertions.
const styles = source.match(/css`([\s\S]*?)`;/)?.[1].replace(/\$\{[\s\S]*?\}/g, 'transparent');
assert.ok(styles, 'Expected the people list stylesheet');
const baseTableStyles = baseTableSource
  .match(/css`([\s\S]*?)`;/)?.[1]
  .replace(/\$\{[\s\S]*?\}/g, '8px');
assert.ok(baseTableStyles, 'Expected the people base table stylesheet');
let browser;

before(async () => {
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
});

test('the component renders the footer after, not inside, the scroll container', () => {
  assert.match(template, /<\/ul>\s*<\/div>\s*\$\{this.renderTotalCount\(\)\}/);
});

for (const count of [1, 12]) {
  for (const width of [225, 400]) {
    test(`${count} results at ${width}px leave names unobstructed by the footer`, async () => {
      const page = await browser.newPage();
      try {
        await page.route('**/*', (route) => route.abort());
        await page.setContent('<div id="host"></div>');
        await page.evaluate(({ styles, count, width }) => {
          const host = document.querySelector('#host');
          host.style.cssText = `width: ${width}px; font: 16px sans-serif;`;
          const root = host.attachShadow({ mode: 'open' });
          // Fixed-height result rows isolate the footer/scroll relationship from avatar loading.
          root.innerHTML = `<style>${styles}
            li { height: 48px; display: flex; align-items: center; }
            </style>
            <div id="root" class="active">
              <div id="list" class="active" style="max-height: 250px;">
                <ul>${Array.from({ length: count }, (_, i) =>
                  `<li><span>Service Principal ${i + 1}</span></li>`).join('')}</ul>
              </div>
              <div id="search-meta">
                <p>Displaying ${count}/${count} results</p> |
                <label title="Include system accounts in search results">
                  <input type="checkbox"> System accounts
                </label>
              </div>
            </div>`;
        }, { styles, count, width });

        const geometry = () => page.evaluate(() => {
          const root = document.querySelector('#host').shadowRoot;
          const list = root.querySelector('#list');
          const footer = root.querySelector('#search-meta');
          const row = root.querySelector('li:last-child');
          const listRect = list.getBoundingClientRect();
          const footerRect = footer.getBoundingClientRect();
          const rowRect = row.getBoundingClientRect();
          return {
            listBottom: listRect.bottom,
            footerTop: footerRect.top,
            rootBottom: root.querySelector('#root').getBoundingClientRect().bottom,
            footerBottom: footerRect.bottom,
            rowTop: rowRect.top,
            rowBottom: rowRect.bottom,
            listTop: listRect.top,
            scrollHeight: list.scrollHeight,
            clientHeight: list.clientHeight,
            rowHit: row.contains(root.elementFromPoint(
              rowRect.left + rowRect.width / 2, rowRect.top + rowRect.height / 2,
            )),
          };
        });
        const initial = await geometry();
        assert.ok(initial.footerTop >= initial.listBottom, 'Footer must not overlay the results');
        assert.ok(
          initial.footerTop - initial.listBottom <= 0.5,
          'Footer must stay attached below the results',
        );
        assert.ok(initial.rootBottom >= initial.footerBottom, 'Footer must reserve normal-flow space');
        assert.equal(initial.scrollHeight > initial.clientHeight, count > 1);

        await page.evaluate(() => {
          const list = document.querySelector('#host').shadowRoot.querySelector('#list');
          list.scrollTop = list.scrollHeight;
        });
        const scrolled = await geometry();
        assert.equal(scrolled.footerTop, initial.footerTop, 'Footer must stay outside the scrolling content');
        assert.ok(scrolled.rowTop >= scrolled.listTop, 'Last result must be fully visible');
        assert.ok(scrolled.rowBottom <= scrolled.listBottom, 'Last result must fit above the footer');
        assert.ok(scrolled.rowHit, 'The last result must not be covered by the footer');
      } finally {
        await page.close();
      }
    });
  }
}

test('people table name cells stay vertically aligned with sibling cells', async () => {
  const page = await browser.newPage();
  try {
    await page.route('**/*', (route) => route.abort());
    await page.setContent('<div id="host"></div>');
    await page.evaluate(
      ({ baseTableStyles }) => {
        const host = document.querySelector('#host');
        host.style.cssText = 'width: 720px; font: 16px sans-serif;';
        const root = host.attachShadow({ mode: 'open' });
        root.innerHTML = `<style>${baseTableStyles}</style>
          <div id="table">
            <table>
              <thead>
                <tr>
                  <th class="avatar">Avatar</th>
                  <th class="name">Name</th>
                  <th class="email">Email</th>
                  <th class="remove">Remove</th>
                </tr>
              </thead>
              <tbody>
                <tr data-case="single">
                  <td class="avatar"><div style="width: 32px; height: 32px; margin: 0 auto;"></div></td>
                  <td class="name"><p>Carson Stark</p></td>
                  <td class="email">Roosevelt52@equinor.com</td>
                  <td class="remove"><div style="width: 24px; height: 24px; margin: 0 auto;"></div></td>
                </tr>
                <tr data-case="expired">
                  <td class="avatar"><div style="width: 32px; height: 32px; margin: 0 auto;"></div></td>
                  <td class="name">
                    <p>Micheal Johnson I</p>
                    <p class="expired">Account expired</p>
                  </td>
                  <td class="email">Lamont.Torp75@equinor.com</td>
                  <td class="remove"><div style="width: 24px; height: 24px; margin: 0 auto;"></div></td>
                </tr>
                <tr data-case="long">
                  <td class="avatar"><div style="width: 32px; height: 32px; margin: 0 auto;"></div></td>
                  <td class="name"><p>Very Long Person Name That Exceeds The Fixed Table Column Width</p></td>
                  <td class="email">long@equinor.com</td>
                  <td class="remove"><div style="width: 24px; height: 24px; margin: 0 auto;"></div></td>
                </tr>
              </tbody>
            </table>
          </div>`;
      },
      { baseTableStyles },
    );

    const rows = await page.evaluate(() => {
      const root = document.querySelector('#host').shadowRoot;
      return [...root.querySelectorAll('tbody tr')].map((row) => {
        const nameCell = row.querySelector('td.name');
        const emailCell = row.querySelector('td.email');
        const nameText = nameCell.querySelector('p:first-child');
        const expiredText = nameCell.querySelector('p.expired');
        const nameRect = nameCell.getBoundingClientRect();
        const emailRect = emailCell.getBoundingClientRect();
        const nameTextRect = nameText.getBoundingClientRect();
        const expiredRect = expiredText?.getBoundingClientRect() ?? null;
        const nameTextStyle = getComputedStyle(nameText);
        return {
          kind: row.dataset.case,
          nameDisplay: getComputedStyle(nameCell).display,
          nameTop: nameRect.top,
          nameBottom: nameRect.bottom,
          nameHeight: nameRect.height,
          nameRight: nameRect.right,
          emailTop: emailRect.top,
          emailBottom: emailRect.bottom,
          emailHeight: emailRect.height,
          nameTextCenterY: nameTextRect.top + nameTextRect.height / 2,
          emailCenterY: emailRect.top + emailRect.height / 2,
          nameTextBottom: nameTextRect.bottom,
          nameTextRight: nameTextRect.right,
          nameTextOverflow: nameTextStyle.textOverflow,
          nameOverflowX: nameTextStyle.overflowX,
          expiredTop: expiredRect?.top ?? null,
        };
      });
    });

    for (const row of rows) {
      assert.equal(row.nameDisplay, 'table-cell', `${row.kind}: td.name must remain a table-cell`);
      assert.ok(
        Math.abs(row.nameTop - row.emailTop) <= 0.5,
        `${row.kind}: td.name top must match sibling cells`,
      );
      assert.ok(
        Math.abs(row.nameBottom - row.emailBottom) <= 0.5,
        `${row.kind}: td.name bottom border must match sibling cells`,
      );
      assert.ok(
        Math.abs(row.nameHeight - row.emailHeight) <= 0.5,
        `${row.kind}: td.name height must match sibling cells`,
      );
    }

    const single = rows.find((row) => row.kind === 'single');
    assert.ok(
      Math.abs(single.nameTextCenterY - single.emailCenterY) <= 1,
      'Single-line name text must be vertically centered with sibling cells',
    );

    const expired = rows.find((row) => row.kind === 'expired');
    assert.ok(
      expired.expiredTop > expired.nameTextBottom,
      'Expired label must render below the person name with vertical spacing',
    );

    const longRow = rows.find((row) => row.kind === 'long');
    assert.equal(longRow.nameTextOverflow, 'ellipsis');
    assert.equal(longRow.nameOverflowX, 'hidden');
    assert.ok(
      longRow.nameTextRight <= longRow.nameRight + 0.5,
      'Long person name must truncate inside the name column',
    );
  } finally {
    await page.close();
  }
});
