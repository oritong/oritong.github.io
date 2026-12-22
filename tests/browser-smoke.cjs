/* Optional browser checks. Only text, DOM and behavior: image/external requests are blocked. */
const assert = require('node:assert/strict');
const { isDeepStrictEqual } = require('node:util');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createServer } = require('../scripts/serve.cjs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const routes = ['#/home', '#/profile', '#/projects', '#/projects/choco-mocha', '#/projects/diamond-continent-plus', '#/resources', '#/wiki', '#/wiki/choco-mocha/multi-license', '#/wiki/diamond-continent-plus/translation-method', '#/wiki/diamond-continent-plus/superflatcore', '#/wiki/diamond-continent-plus/workflow', '#/gallery', '#/search/Minecraft'];
const widths = [320, 360, 390, 639, 640, 760, 761, 959, 960, 1100, 1440];

(async () => {
  const server = createServer();
  let browser;
  const report = { mode: 'DOM and behavior; no image contents, screenshots or external requests', widths, routes, layoutChecks: 0, interactions: [], errors: [], expectedBlockedRequests: 0 };
  try {
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    const base = 'http://127.0.0.1:' + server.address().port;
    browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}) });
    report.browser = browser.version();
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    // Observe drawing calls and scheduled work without reading any canvas pixels.
    await context.addInitScript(() => {
      window.effectCheck = { fills: 0, meteorStrokes: 0, pending: new Set() };
      const fill = CanvasRenderingContext2D.prototype.fill;
      CanvasRenderingContext2D.prototype.fill = function (...args) {
        if (this.canvas.id === 'star-trail') window.effectCheck.fills++;
        return fill.apply(this, args);
      };
      const stroke = CanvasRenderingContext2D.prototype.stroke;
      CanvasRenderingContext2D.prototype.stroke = function (...args) {
        if (this.canvas.id === 'starfield') window.effectCheck.meteorStrokes++;
        return stroke.apply(this, args);
      };
      const request = window.requestAnimationFrame.bind(window);
      const cancel = window.cancelAnimationFrame.bind(window);
      window.requestAnimationFrame = callback => {
        const id = request(time => { window.effectCheck.pending.delete(id); callback(time); });
        window.effectCheck.pending.add(id);
        return id;
      };
      window.cancelAnimationFrame = id => { window.effectCheck.pending.delete(id); cancel(id); };
    });
    await context.route('**/*', route => {
      if (new URL(route.request().url()).hostname !== '127.0.0.1' || route.request().resourceType() === 'image') { report.expectedBlockedRequests++; return route.abort(); }
      return route.continue();
    });
    context.on('page', tab => {
      tab.on('pageerror', error => report.errors.push(error.message));
      tab.on('console', message => { if (message.type() === 'error' && !message.text().includes('net::ERR_FAILED')) report.errors.push(message.text()); });
    });
    const page = await context.newPage();
    const go = async hash => {
      await page.evaluate(value => { location.hash = value; }, hash);
      await page.waitForFunction(value => location.hash === value, hash);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    };
    const check = (name, result) => { report.interactions.push({ name, passed: Boolean(result) }); assert.ok(result, name); };
    const siteReady = tab => tab.evaluate(() => {
      const shell = document.getElementById('site-shell');
      return !shell.inert && !document.querySelector('#lobby, .entry-scan') &&
        getComputedStyle(shell).transform === 'none' && getComputedStyle(document.body).overflow !== 'hidden';
    });
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    check('first visit animates the live page', await page.locator('#site-shell').evaluate(el => el.inert && !el.querySelector('iframe') && !!document.getElementById('ribbon')));
    await page.waitForSelector('body[data-phase="check"]', { state: 'attached', timeout: 10000 });
    await page.waitForSelector('#lobby', { state: 'detached', timeout: 10000 });
    check('automatic entry restores scrolling and controls', await siteReady(page));
    await go('#/projects');
    await go('#/home');
    check('returning home does not replay the entry', await siteReady(page));
    await page.reload({ waitUntil: 'domcontentloaded' });
    check('refresh stays in the same session', await siteReady(page));

    const homeTab = await context.newPage();
    await homeTab.setViewportSize({ width: 390, height: 844 });
    await homeTab.goto(base + '/#/home');
    check('independent home tab gets its own entry', await homeTab.locator('#lobby').count() === 1);
    await homeTab.locator('#pause').click();
    await homeTab.waitForTimeout(1700);
    check('pause holds automatic entry', await homeTab.locator('#pause').getAttribute('aria-pressed') === 'true' && await homeTab.locator('body').getAttribute('data-phase') === 'wait');
    for (const [width, height] of [[360, 480], [540, 720], [720, 720], [390, 844]]) {
      await homeTab.setViewportSize({ width, height });
      const controlsClear = await homeTab.locator('#lobby').evaluate(lobby => {
        const bounds = selector => lobby.querySelector(selector).getBoundingClientRect();
        return bounds('.file').bottom <= Math.min(bounds('#pause').top, bounds('#skip-entry').top);
      });
      check('entry controls clear of profile at ' + width + 'x' + height, controlsClear);
    }
    await homeTab.locator('#skip-entry').click();
    check('skip restores the home page', await siteReady(homeTab) && await homeTab.locator('#home-title').count() === 1);
    await homeTab.reload();
    check('skipping counts as a visit', await siteReady(homeTab));
    await homeTab.close();

    const wikiTab = await context.newPage();
    const section = '#/wiki/diamond-continent-plus/translation-method?section=client-scripts';
    await wikiTab.setViewportSize({ width: 390, height: 844 });
    await wikiTab.goto(base + '/' + section);
    await wikiTab.waitForFunction(() => document.activeElement.id === 'client-scripts');
    check('wiki deep link skips entry and focuses section', wikiTab.url().endsWith(section) && await siteReady(wikiTab));
    await wikiTab.goto(base + '/#/home');
    await wikiTab.waitForFunction(() => location.hash === '#/home');
    await wikiTab.reload({ waitUntil: 'domcontentloaded' });
    check('subpage visit does not consume home entry', await wikiTab.locator('#lobby').count() === 1);
    await wikiTab.reload({ waitUntil: 'domcontentloaded' });
    check('mid-entry refresh on home does not replay', await siteReady(wikiTab) && await wikiTab.locator('#home-title').count() === 1);
    await wikiTab.close();

    const projectTab = await context.newPage();
    await projectTab.goto(base + '/#/projects/choco-mocha', { waitUntil: 'domcontentloaded' });
    check('project deep link skips entry', await siteReady(projectTab) && await projectTab.locator('h1').textContent() === 'Choco Mocha');
    await projectTab.close();

    const quietTab = await context.newPage();
    await quietTab.emulateMedia({ reducedMotion: 'reduce' });
    await quietTab.goto(base);
    check('reduced motion bypasses the entry', await siteReady(quietTab));
    await quietTab.close();

    const privateTab = await context.newPage();
    await privateTab.addInitScript(() => Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } }));
    await privateTab.goto(base);
    check('unavailable session storage keeps the site usable', await siteReady(privateTab) && await privateTab.locator('#home-title').count() === 1);
    await privateTab.close();

    const demo = await context.newPage();
    await demo.goto(base + '/docs/entry-motion.html');
    await demo.keyboard.press('Escape');
    await demo.locator('#again').click();
    check('standalone preview replays without a nested entry', await demo.locator('body').getAttribute('data-phase') === 'fold' && await demo.frameLocator('#site').locator('#lobby').count() === 0);
    await demo.goto(base);
    check('preview leaves the first site visit untouched', await demo.locator('#lobby').count() === 1);
    await demo.keyboard.press('Escape');
    check('Escape skips the entry immediately', await siteReady(demo));
    await demo.close();

    check('background animation defaults to on', await page.locator('#motion-toggle').getAttribute('aria-pressed') === 'true');
    await page.waitForFunction(() => window.effectCheck.meteorStrokes > 0, null, { timeout: 6000 });
    check('random meteor renders without pointer movement', true);
    check('project quote removed', await page.evaluate(() => {
      const section = [...document.querySelectorAll('.home-section')].find(el => el.querySelector('h2')?.textContent === '我的项目');
      return section && !section.textContent.includes('喜欢充满了童话和梦想的世界') && !section.textContent.includes('— 哦里冻');
    }));
    check('featured project fills its row', await page.locator('.featured-layout').evaluate(el => Math.abs(el.getBoundingClientRect().width - el.querySelector('.project-card').getBoundingClientRect().width) < 1));
    const plate = page.locator('.specimen');
    check('hero starts with the voxel illustration', await plate.getAttribute('src') === 'assets/voxel.webp');
    await page.getByRole('button', { name: '下一幅插图' }).click();
    check('next hero illustration', await plate.getAttribute('src') === 'assets/rhythm.webp');
    await page.getByRole('button', { name: '上一幅插图' }).press('Enter');
    await page.keyboard.press('Enter');
    check('hero wraps using keyboard controls', await plate.getAttribute('src') === 'assets/archive.webp' && await page.locator('.figure-count b').textContent() === '03');
    await page.getByRole('button', { name: '向下浏览首页内容' }).click();
    check('home scroll link moves focus below the hero', await page.locator('.home-grid').evaluate(el => el === document.activeElement));
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await go(route);
        const layout = await page.evaluate(() => {
          const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
          const style = getComputedStyle(document.documentElement);
          const hex = document.querySelector('meta[name="theme-color"]').content;
          const rgb = 'rgb(' + hex.slice(1).match(/../g).map(value => parseInt(value, 16)).join(', ') + ')';
          return { overflow: document.documentElement.scrollWidth - innerWidth, headings: document.querySelectorAll('h1').length, uniqueIds: new Set(ids).size === ids.length, styled: style.backgroundColor === rgb && style.getPropertyValue('--color-background').trim() === hex };
        });
        assert.ok(layout.overflow <= 1, width + ' ' + route + ' overflows by ' + layout.overflow);
        assert.equal(layout.headings, 1, route + ' must have one H1');
        assert.ok(layout.uniqueIds, route + ' has duplicate IDs');
        assert.ok(layout.styled, 'Stylesheet must load and parse');
        report.layoutChecks++;
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await go('#/home');
    check('only selected project is featured', await page.locator('.project-card').count() === 1);
    await page.locator('#menu-toggle').click();
    check('menu opens and focuses links', await page.evaluate(() => document.activeElement.closest('#site-navigation') !== null));
    await page.keyboard.press('Escape');
    check('menu closes and restores focus', await page.locator('#menu-toggle').evaluate(el => el === document.activeElement && el.getAttribute('aria-expanded') === 'false'));
    check('closed menu cannot receive focus', await page.locator('#site-navigation').evaluate(el => el.inert));
    await page.locator('#menu-toggle').click();
    await page.locator('#site-navigation a').nth(1).click();
    await page.waitForURL('**/#/projects');
    check('route change focuses H1', await page.locator('h1').evaluate(el => el === document.activeElement));
    check('page scrolling restored', await page.evaluate(() => !document.body.classList.contains('menu-open')));
    await go('#/wiki/diamond-continent-plus/translation-method');
    check('mobile Wiki directory collapses', !(await page.locator('#wiki-directory').evaluate(el => el.open)));
    await page.locator('#wiki-directory summary').click();
    check('Wiki directory opens', await page.locator('#wiki-directory').evaluate(el => el.open));
    await page.locator('a[data-section]').nth(2).click();
    await page.waitForFunction(() => document.activeElement.id === 'client-scripts');
    check('article anchor is shareable', page.url().endsWith('?section=client-scripts'));
    await page.locator('.article-pagination a').click();
    await page.waitForURL('**/superflatcore');
    check('core mod article follows translation guide', await page.locator('h1').textContent() === 'SuperFlatCore');
    await page.locator('.article-pagination [data-direction="next"]').click();
    await page.waitForURL('**/workflow');
    check('next article works', await page.locator('h1').textContent() === '流程梳理');
    await page.evaluate(() => { location.hash = '#/wiki/diamond-continent-plus/overview'; });
    await page.waitForURL('**/translation-method');
    check('legacy Wiki alias remains functional', await page.locator('h1').textContent() === '如何将整合包翻译为不同语言');
    for (const hash of ['#/wiki/missing/overview', '#/wiki/choco-mocha/missing', '#/search/%', '#/missing']) {
      await go(hash); check('recovery: ' + hash, (await page.locator('h1').textContent()).includes('还没有'));
    }
    await go('#/resources');
    const resources = await page.evaluate(() => window.SITE_CONTENT.resources);
    const toolIndex = resources.findIndex(item => item.name === '数据包生成器');
    assert.notEqual(toolIndex, -1, 'test bookmark must exist');
    const tool = resources[toolIndex];
    const tools = resources.filter(item => item.category === tool.category).map(item => item.name);
    await page.locator(`[data-filter="${tool.category}"]`).click();
    const filtered = () => page.locator('.resource-row strong').allTextContents();
    check('filter matches data', tools.length < resources.length && isDeepStrictEqual(await filtered(), tools));
    await page.reload({ waitUntil: 'domcontentloaded' });
    check('filter survives refresh', isDeepStrictEqual(await filtered(), tools));
    await page.locator('#site-search').fill(tool.name);
    await page.locator('#site-search').press('ArrowDown');
    check('search keyboard suggestions', await page.evaluate(() => document.activeElement.classList.contains('search-result-row')));
    await page.keyboard.press('Enter');
    const target = 'resource-' + (toolIndex + 1);
    await page.waitForFunction(id => document.activeElement.id === id, target);
    check('search locates exact resource', page.url().endsWith('/resources/' + target));
    await page.locator('#site-search').fill('kubejs//assets');
    await page.locator('#site-search').press('Enter');
    await page.waitForFunction(() => document.querySelector('h1').textContent.includes('kubejs//assets'));
    check('search query preserved', true);
    await page.locator('#site-search').fill('鰹ノえぼシ');
    await page.locator('.search-result-row').first().click();
    await page.waitForFunction(() => document.activeElement.id === 'artwork-1');
    check('search locates exact artwork', page.url().endsWith('/gallery/artwork-1'));
    const artworks = await page.evaluate(() => window.SITE_CONTENT.gallery.artworks);
    check('gallery references retained', await page.locator('.gallery-image-frame img').count() === artworks.length);
    check('artist links retained', await page.locator('.gallery-credits > .gallery-artist-link').count() === artworks.filter(item => item.artistUrl).length);
    check('co-owner links retained', await page.locator('.gallery-co-owner a').count() === artworks.filter(item => item.coOwnerUrl).length);
    await go('#/profile');
    // Mock only the clipboard to avoid replacing the user's system clipboard on reruns.
    await page.evaluate(() => { window.testClipboard = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async text => { window.testClipboard = text; } } }); });
    await page.locator('[data-copy-group]').first().click();
    check('QQ copy output', await page.evaluate(() => window.testClipboard) === '946391190');
    await go('#/wiki/diamond-continent-plus/translation-method');
    await page.locator('[data-copy-code]').click();
    check('code copy output', await page.evaluate(() => window.testClipboard) === "ClientEvents.lang('en_us', e => {");
    await page.locator('.appearance-settings summary').click();
    await page.locator('#motion-toggle').click();
    check('background can be disabled separately', await page.locator('#motion-toggle').getAttribute('aria-pressed') === 'false');
    check('star trail defaults to on', await page.locator('#trail-toggle').getAttribute('aria-pressed') === 'true');
    const fillsBefore = await page.evaluate(() => window.effectCheck.fills);
    await page.mouse.move(100, 150);
    await page.mouse.move(260, 270, { steps: 8 });
    await page.waitForFunction(count => window.effectCheck.fills > count, fillsBefore);
    check('mouse movement draws stars with background disabled', true);
    await page.waitForTimeout(1200);
    check('trail stops requesting frames after fading', await page.evaluate(() => window.effectCheck.pending.size === 0));
    const afterFade = await page.evaluate(() => window.effectCheck.fills);
    await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'touch', clientX: 100, clientY: 100 })));
    await page.waitForTimeout(100);
    check('touch does not generate stars', await page.evaluate(() => window.effectCheck.fills) === afterFade);
    check('trail does not intercept input', await page.locator('#star-trail').evaluate(el => getComputedStyle(el).pointerEvents === 'none'));
    await page.locator('#trail-toggle').click();
    await page.reload({ waitUntil: 'domcontentloaded' });
    check('trail can be disabled and choice persists', await page.locator('#trail-toggle').getAttribute('aria-pressed') === 'false');
    check('background disabled choice persists', await page.locator('#motion-toggle').getAttribute('aria-pressed') === 'false');
    await page.locator('.appearance-settings summary').click();
    await page.locator('#trail-toggle').click();
    await page.reload({ waitUntil: 'domcontentloaded' });
    check('trail can be reenabled and choice persists', await page.locator('#trail-toggle').getAttribute('aria-pressed') === 'true');
    await page.locator('.appearance-settings summary').click();
    await page.locator('#motion-toggle').click();
    check('effects can be enabled', await page.locator('#motion-toggle').getAttribute('aria-pressed') === 'true');
    await page.reload({ waitUntil: 'domcontentloaded' });
    check('effect choice persists', await page.locator('#motion-toggle').getAttribute('aria-pressed') === 'true');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => document.getElementById('motion-toggle').disabled);
    check('reduced motion takes priority', await page.locator('#motion-toggle').getAttribute('aria-pressed') === 'false' && await page.locator('#trail-toggle').getAttribute('aria-pressed') === 'false' && await page.locator('#trail-toggle').isDisabled());
    check('reduced motion stops both canvases', await page.evaluate(() => window.effectCheck.pending.size === 0 && getComputedStyle(document.getElementById('star-trail')).display === 'none'));
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 390, height: 844 });
    await go('#/wiki/diamond-continent-plus/translation-method');
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    check('article reflows at 200 percent text size', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(report.errors, []);
    report.passed = true;
    console.log(JSON.stringify({ passed: true, layoutChecks: report.layoutChecks, interactions: report.interactions.length, errors: report.errors }, null, 2));
  } catch (error) {
    report.passed = false; report.failure = error.message; process.exitCode = 1; console.error(error);
  } finally {
    await fs.writeFile(path.join(__dirname, '../docs/browser-checks.json'), JSON.stringify(report, null, 2) + '\n');
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})();
