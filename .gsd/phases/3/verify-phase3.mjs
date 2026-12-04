import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const WORKSPACE_ROOT = process.cwd();
const OUTPUT_DIR = path.join(WORKSPACE_ROOT, '.gsd', 'phases', '3');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PREVIEW_PORT = 4173;
const CDP_PORT = 9222;
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}`;

function assert(condition, message) {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

function auditWhiteLabelAndAssets() {
  const targets = [
    ...walkFiles(path.join(WORKSPACE_ROOT, 'src')),
    path.join(WORKSPACE_ROOT, 'index.html'),
    ...walkFiles(path.join(WORKSPACE_ROOT, 'dist')),
  ];

  const badMatches = [];
  for (const filePath of targets) {
    if (!/\.(tsx?|jsx?|html|css|js|svg|json)$/i.test(filePath)) continue;
    const content = fs.readFileSync(filePath, 'utf8');
    if (/nexpept/i.test(content)) {
      badMatches.push(`nexpept found in ${path.relative(WORKSPACE_ROOT, filePath)}`);
    }
    if (/figma\.com\/api\/mcp\/asset/i.test(content)) {
      badMatches.push(`figma.com/api/mcp/asset found in ${path.relative(WORKSPACE_ROOT, filePath)}`);
    }
  }
  assert(badMatches.length === 0, `White-label / external URL leaks: ${badMatches.join('; ')}`);

  const iconsDir = path.join(WORKSPACE_ROOT, 'public', 'assets', 'icons');
  const svgFiles = fs.readdirSync(iconsDir).filter((name) => name.endsWith('.svg'));
  assert(svgFiles.length === 33, `Expected 33 SVG icons in public/assets/icons, found ${svgFiles.length}`);
  for (const name of svgFiles) {
    const size = fs.statSync(path.join(iconsDir, name)).size;
    assert(size > 0, `Empty SVG icon: ${name}`);
  }

  const vialPath = path.join(WORKSPACE_ROOT, 'public', 'assets', 'images', 'vial-unlabeled.png');
  assert(fs.existsSync(vialPath), 'vial-unlabeled.png missing');
  const vialSize = fs.statSync(vialPath).size;
  assert(vialSize > 0, 'vial-unlabeled.png is empty');

  console.log(`[AUDIT] White-label clean (0 leaks across ${targets.length} files), 33 SVGs non-empty, vial-unlabeled.png (${vialSize} bytes)`);
}

async function waitForHttpOk(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.text();
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('CDP WebSocket connect timeout')), 8000);
      this.ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      });
      this.ws.addEventListener('error', (err) => {
        clearTimeout(timer);
        reject(new Error(`CDP WebSocket error: ${err?.message || 'unknown'}`));
      });
    });

    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) {
          reject(new Error(`CDP error (${msg.error.code}): ${msg.error.message}`));
        } else {
          resolve(msg.result);
        }
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const cb of this.listeners.get(msg.method)) {
          cb(msg.params);
        }
      }
    });
  }

  on(method, cb) {
    if (!this.listeners.has(method)) {
      this.listeners.set(method, []);
    }
    this.listeners.get(method).push(cb);
  }

  once(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.off(method, wrapper);
        reject(new Error(`Timed out waiting for CDP event ${method}`));
      }, timeoutMs);
      const wrapper = (params) => {
        clearTimeout(timer);
        this.off(method, wrapper);
        resolve(params);
      };
      this.on(method, wrapper);
    });
  }

  off(method, cb) {
    const list = this.listeners.get(method);
    if (!list) return;
    this.listeners.set(
      method,
      list.filter((fn) => fn !== cb),
    );
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`Page eval exception: ${res.exceptionDetails.text || JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result?.value;
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

function killProcessTree(pid) {
  if (!pid) return;
  try {
    execSync(`taskkill /pid ${pid} /T /F`, { stdio: 'ignore' });
  } catch {
    // already exited
  }
}

async function sleep(ms) {
  await new Promise((r) => setTimeout(r, ms));
}

async function run() {
  auditWhiteLabelAndAssets();

  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'peptides-cdp-'));
  let previewProc = null;
  let chromeProc = null;
  let cdp = null;

  let previewLogs = '';
  let chromeLogs = '';
  try {
    previewProc = spawn(
      `npx.cmd vite preview --port ${PREVIEW_PORT} --strictPort --host 127.0.0.1`,
      {
        cwd: WORKSPACE_ROOT,
        shell: true,
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    );

    previewProc.stdout.on('data', (chunk) => {
      previewLogs += chunk.toString();
    });
    previewProc.stderr.on('data', (chunk) => {
      previewLogs += chunk.toString();
    });

    try {
      await waitForHttpOk(BASE_URL, 15000);
    } catch (err) {
      throw new Error(`${err.message}\n[PREVIEW LOGS]\n${previewLogs}`);
    }
    console.log(`[SERVER] vite preview listening at ${BASE_URL}`);

    chromeProc = spawn(
      CHROME_PATH,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--no-first-run',
        '--no-default-browser-check',
        `--remote-debugging-port=${CDP_PORT}`,
        `--user-data-dir=${tempProfileDir}`,
        'about:blank',
      ],
      {
        cwd: WORKSPACE_ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    );
    chromeProc.stdout.on('data', (chunk) => {
      chromeLogs += chunk.toString();
    });
    chromeProc.stderr.on('data', (chunk) => {
      chromeLogs += chunk.toString();
    });

    let targetsJson;
    try {
      targetsJson = await waitForHttpOk(`http://127.0.0.1:${CDP_PORT}/json/list`, 15000);
    } catch (err) {
      throw new Error(`${err.message}\n[CHROME LOGS]\n${chromeLogs}`);
    }
    const targets = JSON.parse(targetsJson);
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    assert(pageTarget && pageTarget.webSocketDebuggerUrl, 'No Chrome CDP page target found');

    cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('DOM.enable');

    const consoleErrors = [];
    const pageExceptions = [];

    cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const text = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        consoleErrors.push(text);
      }
    });
    cdp.on('Runtime.exceptionThrown', (params) => {
      pageExceptions.push(params.exceptionDetails?.text || 'Uncaught exception');
    });

    async function navigateClean() {
      const loadPromise = cdp.once('Page.loadEventFired');
      await cdp.send('Page.navigate', { url: BASE_URL });
      await loadPromise;
      await cdp.eval(`(async () => {
        if (document.fonts && document.fonts.ready) {
          await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
        }
        await Promise.all(Array.from(document.images).map(img =>
          img.complete ? Promise.resolve() : new Promise(res => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
            setTimeout(res, 1500);
          })
        ));
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      })()`);
    }

    await navigateClean();

    const viewports = [
      { width: 1440, height: 900, mobile: false, screenshot: 'verify-1440.png' },
      { width: 1280, height: 800, mobile: false, screenshot: null },
      { width: 768, height: 1024, mobile: false, screenshot: 'verify-768.png' },
      { width: 375, height: 812, mobile: true, screenshot: 'verify-375.png' },
    ];

    for (const vp of viewports) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });
      await cdp.eval(`new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);

      const layoutReport = await cdp.eval(`(() => {
        const doc = document.documentElement;
        const timeline = document.querySelector('#quality [class*="h-[300px]"]');
        const stepper = document.querySelector('#quality .grid');
        const imgs = Array.from(document.querySelectorAll('img'));
        const brokenImgs = imgs
          .filter(img => {
            const style = window.getComputedStyle(img);
            return style.display !== 'none' && (!img.complete || img.naturalWidth === 0);
          })
          .map(img => img.getAttribute('src'));

        const vialImgs = imgs.filter(img => (img.getAttribute('src') || '').includes('vial-unlabeled.png'));
        const vialsWithoutLogo = vialImgs.filter(img => !img.parentElement?.textContent?.includes('YOUR LOGO')).length;
        const brandLogos = Array.from(document.querySelectorAll('[aria-label="Your Brand"]'));
        const logosWithText = brandLogos.filter(el => el.textContent?.includes('YOUR LOGO')).length;

        const heroH1 = document.querySelector('main section:first-of-type h1');
        const bestGrid = document.querySelector('#best-sellers .grid');
        const faqContainer = document.querySelector('#faq > div');
        const headerSearch = document.querySelector('header input[aria-label="Search compounds"]')?.closest('.relative');

        return {
          innerWidth: window.innerWidth,
          scrollWidth: doc.scrollWidth,
          scrollHeight: doc.scrollHeight,
          timelineVisible: timeline ? timeline.offsetParent !== null : null,
          timelineWidth: timeline ? timeline.offsetWidth : null,
          stepperVisible: stepper ? stepper.offsetParent !== null : null,
          totalImgs: imgs.length,
          brokenImgs,
          vialCount: vialImgs.length,
          vialsWithoutLogo,
          logosWithText,
          heroH1FontSize: heroH1 ? getComputedStyle(heroH1).fontSize : null,
          bestGridCols: bestGrid ? getComputedStyle(bestGrid).gridTemplateColumns.split(' ').length : null,
          faqPaddingLeft: faqContainer ? getComputedStyle(faqContainer).paddingLeft : null,
          headerSearchWidth: headerSearch ? getComputedStyle(headerSearch).width : null,
        };
      })()`);

      assert(
        layoutReport.scrollWidth <= layoutReport.innerWidth,
        `${vp.width}px horizontal overflow: scrollWidth=${layoutReport.scrollWidth} > innerWidth=${layoutReport.innerWidth}`,
      );
      assert(
        layoutReport.brokenImgs.length === 0,
        `${vp.width}px broken images: ${layoutReport.brokenImgs.join(', ')}`,
      );
      assert(layoutReport.vialCount >= 18, `${vp.width}px expected >=18 vials, got ${layoutReport.vialCount}`);
      assert(layoutReport.vialsWithoutLogo === 0, `${vp.width}px vials missing YOUR LOGO overlay: ${layoutReport.vialsWithoutLogo}`);
      assert(layoutReport.logosWithText >= 2, `${vp.width}px expected Header + Footer YOUR LOGO, got ${layoutReport.logosWithText}`);

      if (vp.width === 1440) {
        assert(layoutReport.timelineVisible === true && layoutReport.timelineWidth === 1200, `1440px Quality timeline check failed: ${JSON.stringify(layoutReport)}`);
        assert(layoutReport.stepperVisible === false, '1440px mobile stepper should be hidden');
        assert(layoutReport.heroH1FontSize === '72px', `1440px Hero H1 expected 72px, got ${layoutReport.heroH1FontSize}`);
        assert(layoutReport.bestGridCols === 4, `1440px BestSellers grid expected 4 cols, got ${layoutReport.bestGridCols}`);
        assert(layoutReport.faqPaddingLeft === '320px', `1440px FAQ padding-left expected 320px, got ${layoutReport.faqPaddingLeft}`);
        assert(layoutReport.headerSearchWidth === '360px', `1440px Header search width expected 360px, got ${layoutReport.headerSearchWidth}`);
      } else if (vp.width === 768 || vp.width === 375) {
        assert(layoutReport.timelineVisible === false, `${vp.width}px 1200px timeline should be hidden`);
        assert(layoutReport.stepperVisible === true, `${vp.width}px mobile/tablet stepper should be visible`);
      }

      if (vp.screenshot) {
        const shot = await cdp.send('Page.captureScreenshot', {
          format: 'png',
          captureBeyondViewport: true,
          fromSurface: true,
          clip: {
            x: 0,
            y: 0,
            width: vp.width,
            height: layoutReport.scrollHeight,
            scale: 1,
          },
        });
        const shotPath = path.join(OUTPUT_DIR, vp.screenshot);
        fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
        console.log(`[VIEWPORT ${vp.width}px] OK scrollWidth=${layoutReport.scrollWidth}/${layoutReport.innerWidth}, height=${layoutReport.scrollHeight}, screenshot=${vp.screenshot}`);
      } else {
        console.log(`[VIEWPORT ${vp.width}px] OK scrollWidth=${layoutReport.scrollWidth}/${layoutReport.innerWidth}, height=${layoutReport.scrollHeight}`);
      }
    }

    // Mobile menu drawer check at 375x812
    const mobileMenuCheck = await cdp.eval(`(async () => {
      const btn = document.querySelector('button[aria-label="Toggle navigation menu"]');
      if (!btn || btn.offsetParent === null) return { error: 'Toggle button not visible at 375px' };
      const initialExpanded = btn.getAttribute('aria-expanded');
      btn.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const openExpanded = btn.getAttribute('aria-expanded');
      const mobileNav = document.querySelector('nav[aria-label="Mobile category navigation"]');
      const navRect = mobileNav ? mobileNav.getBoundingClientRect() : null;
      const navDisplay = mobileNav ? getComputedStyle(mobileNav).display : null;
      const openOverflow = document.documentElement.scrollWidth > window.innerWidth;
      const metabolicLink = Array.from(mobileNav?.querySelectorAll('a') || []).find(a => a.textContent?.trim() === 'Metabolic');
      metabolicLink?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const closedExpanded = btn.getAttribute('aria-expanded');
      return {
        initialExpanded,
        openExpanded,
        mobileNavVisible: Boolean(mobileNav && navRect && navRect.height > 0 && navDisplay !== 'none'),
        navRect: navRect ? { w: navRect.width, h: navRect.height } : null,
        navDisplay,
        openOverflow,
        closedExpanded,
      };
    })()`);
    assert(!mobileMenuCheck.error, mobileMenuCheck.error);
    assert(mobileMenuCheck.initialExpanded === 'false' && mobileMenuCheck.openExpanded === 'true' && mobileMenuCheck.mobileNavVisible && !mobileMenuCheck.openOverflow && mobileMenuCheck.closedExpanded === 'false', `Mobile drawer check failed: ${JSON.stringify(mobileMenuCheck)}`);
    console.log('[MOBILE 375px] Navigation drawer open/overflow/close verified');

    // Reset clean page at 1440x900 for interactive tests
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await navigateClean();

    // Test 1: Initial state
    const test1 = await cdp.eval(`(() => {
      const cartBtn = Array.from(document.querySelectorAll('header button')).find(b => b.textContent?.includes('Cart ('));
      const cardCount = document.querySelectorAll('#best-sellers article').length;
      const openFaqs = Array.from(document.querySelectorAll('#faq button[aria-expanded="true"]'));
      return {
        cartText: cartBtn?.textContent?.trim(),
        cardCount,
        openFaqCount: openFaqs.length,
        openFaqQuestion: openFaqs[0]?.textContent?.trim(),
      };
    })()`);
    assert(test1.cartText === 'Cart (2)', `Test 1 cartText expected 'Cart (2)', got '${test1.cartText}'`);
    assert(test1.cardCount === 8, `Test 1 cardCount expected 8, got ${test1.cardCount}`);
    assert(test1.openFaqCount === 1 && test1.openFaqQuestion?.includes('return policy'), `Test 1 FAQ initial state failed: ${JSON.stringify(test1)}`);
    console.log('[TEST 1] Initial state OK (Cart (2), 8 cards, FAQ #2 open)');

    // Test 2: Live search dropdown + clear
    const test2 = await cdp.eval(`(async () => {
      const input = document.querySelector('input[aria-label="Search compounds"]');
      input.focus();
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'BPC');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const listbox = document.querySelector('[role="listbox"][aria-label="Matching compounds"]');
      const listboxText = listbox?.textContent || '';
      const clearBtn = document.querySelector('button[aria-label="Clear search"]');
      clearBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      return {
        listboxFound: Boolean(listbox),
        hasBpc: listboxText.includes('BPC-157'),
        clearedValue: input.value,
        listboxAfterClear: Boolean(document.querySelector('[role="listbox"][aria-label="Matching compounds"]')),
        cardsAfterClear: document.querySelectorAll('#best-sellers article').length,
      };
    })()`);
    assert(test2.listboxFound && test2.hasBpc && test2.clearedValue === '' && !test2.listboxAfterClear && test2.cardsAfterClear === 8, `Test 2 failed: ${JSON.stringify(test2)}`);
    console.log('[TEST 2] Header live search dropdown + Clear OK');

    // Test 3: Category tabs & View all
    const test3 = await cdp.eval(`(async () => {
      const metabolicBtn = Array.from(document.querySelectorAll('#best-sellers button')).find(b => b.textContent?.trim() === 'Metabolic');
      metabolicBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const metabolicPressed = metabolicBtn?.getAttribute('aria-pressed');
      const metabolicCards = document.querySelectorAll('#best-sellers article').length;
      const viewAllBtn = Array.from(document.querySelectorAll('#best-sellers button')).find(b => b.textContent?.includes('View all 52 products'));
      viewAllBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const allCards = document.querySelectorAll('#best-sellers article').length;
      const toggleLabelAfter = Array.from(document.querySelectorAll('#best-sellers button')).find(b => b.textContent?.includes('Show featured 8'))?.textContent?.trim();
      return { metabolicPressed, metabolicCards, allCards, toggleLabelAfter };
    })()`);
    assert(test3.metabolicPressed === 'true' && test3.metabolicCards > 0 && test3.metabolicCards < 8 && test3.allCards === 17 && test3.toggleLabelAfter === 'Show featured 8', `Test 3 failed: ${JSON.stringify(test3)}`);
    console.log('[TEST 3] Category tabs & View all (17 cards) OK');

    // Test 4: CartDrawer & bundle discount math + $250 CAD free shipping + checkout
    const test4 = await cdp.eval(`(async () => {
      const cartBtn = Array.from(document.querySelectorAll('header button')).find(b => b.textContent?.includes('Cart ('));
      cartBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const dialog = () => document.querySelector('[role="dialog"][aria-label="Research cart"]');
      const txt = () => dialog()?.textContent || '';
      const s2 = txt();
      const incBtn = () => dialog()?.querySelector('button[aria-label^="Increase quantity of"]');

      const clickInc = async (times) => {
        for (let i = 0; i < times; i++) {
          incBtn()?.click();
          await new Promise(r => requestAnimationFrame(r));
        }
        await new Promise(r => requestAnimationFrame(r));
      };

      await clickInc(1); // 3 vials
      const s3 = txt();
      await clickInc(2); // 5 vials
      const s5 = txt();
      await clickInc(5); // 10 vials
      const s10 = txt();

      const checkoutBtn = Array.from(dialog()?.querySelectorAll('button') || []).find(b => b.textContent?.includes('Proceed to sample checkout'));
      checkoutBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const sCheckout = txt();

      dialog()?.querySelector('button[aria-label="Close research cart"]')?.click();
      await new Promise(r => requestAnimationFrame(r));

      return {
        hasInitial145: s2.includes('$145.00'),
        hasPrompt1More: s2.includes('Add 1 more vial'),
        has3Vial5Pct: s3.includes('5% off active') && s3.includes('Bundle discount (5% off)'),
        has5Vial10Pct: s5.includes('10% off active') && s5.includes('Bundle discount (10% off)'),
        has10Vial20Pct: s10.includes('20% off active') && s10.includes('Bundle discount (20% off)'),
        hasFreeShipping: s10.includes('Free tracked Canada Post Xpresspost unlocked') && s10.includes('Free'),
        hasOrderCode: sCheckout.includes('YB-ORD-2026'),
        closed: !dialog(),
      };
    })()`);
    assert(
      test4.hasInitial145 && test4.hasPrompt1More && test4.has3Vial5Pct && test4.has5Vial10Pct && test4.has10Vial20Pct && test4.hasFreeShipping && test4.hasOrderCode && test4.closed,
      `Test 4 failed: ${JSON.stringify(test4)}`,
    );
    console.log('[TEST 4] CartDrawer discounts (0%->5%->10%->20%), Free >=$250 CAD shipping & YB-ORD-2026 OK');

    // Hero '+' button feedback check + Test 5: Bundle "Start a bundle"
    const test5 = await cdp.eval(`(async () => {
      const heroAddBtn = document.querySelector('main section:first-of-type button[aria-label^="Add GLP-1 (S)"]');
      heroAddBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const heroHasAdded = document.querySelector('main section:first-of-type')?.textContent?.includes('Added');

      const bundleButtons = Array.from(document.querySelectorAll('#bundles button'));
      const fiveVialBtn = bundleButtons.find(b => b.parentElement?.textContent?.includes('5+ vials') && b.textContent?.includes('Start a bundle'));
      fiveVialBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const bannerText = document.querySelector('#best-sellers')?.textContent || '';
      return {
        heroHasAdded,
        hasBundleBanner: bannerText.includes('Building 5+ vials bundle') && bannerText.includes('10% off'),
      };
    })()`);
    assert(test5.heroHasAdded && test5.hasBundleBanner, `Test 5 / Hero+ failed: ${JSON.stringify(test5)}`);
    console.log('[TEST 5] Hero "+" Added feedback & Start a bundle banner OK');

    // Test 6: CoaModal + Escape close
    const test6 = await cdp.eval(`(async () => {
      const openCoaBtn = Array.from(document.querySelectorAll('#coa-library button')).find(b => b.textContent?.includes('Open the COA library'));
      openCoaBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const modal = document.querySelector('[role="dialog"][aria-label="Certificate of analysis library"]');
      const txt = modal?.textContent || '';
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      return {
        opened: Boolean(modal),
        hasHplc: txt.includes('HPLC-UV'),
        hasPurity: txt.includes('99.63%'),
        hasPassed: txt.includes('Passed'),
        closedOnEsc: !document.querySelector('[role="dialog"][aria-label="Certificate of analysis library"]'),
      };
    })()`);
    assert(test6.opened && test6.hasHplc && test6.hasPurity && test6.hasPassed && test6.closedOnEsc, `Test 6 failed: ${JSON.stringify(test6)}`);
    console.log('[TEST 6] CoaModal content & Escape dismissal OK');

    // Test 7: AccountModal lookup
    const test7 = await cdp.eval(`(async () => {
      document.querySelector('header button[aria-label="Account"]')?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const modal = document.querySelector('[role="dialog"][aria-label$="Researcher Account"]');
      const orderInput = modal?.querySelector('input[type="text"]');
      const emailInput = modal?.querySelector('input[type="email"]');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(orderInput, 'YB-1042');
      orderInput.dispatchEvent(new Event('input', { bubbles: true }));
      setter.call(emailInput, 'researcher@example.com');
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => requestAnimationFrame(r));
      modal?.querySelector('form button[type="submit"]')?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const txt = modal?.textContent || '';
      modal?.querySelector('button[aria-label="Close researcher account modal"]')?.click();
      await new Promise(r => requestAnimationFrame(r));
      return {
        opened: Boolean(modal),
        hasLookupConfirmation: txt.includes('Order YB-1042') && txt.includes('researcher@example.com'),
        closed: !document.querySelector('[role="dialog"][aria-label$="Researcher Account"]'),
      };
    })()`);
    assert(test7.opened && test7.hasLookupConfirmation && test7.closed, `Test 7 failed: ${JSON.stringify(test7)}`);
    console.log('[TEST 7] AccountModal lookup & close OK');

    // Test 8: FAQ View all / Collapse all
    const test8 = await cdp.eval(`(async () => {
      const viewAllBtn = () => Array.from(document.querySelectorAll('#faq button')).find(b => b.textContent?.includes('FAQs'));
      viewAllBtn()?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const expandedAll = document.querySelectorAll('#faq button[aria-expanded="true"]').length;
      const collapseLabel = viewAllBtn()?.textContent?.trim();
      viewAllBtn()?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const collapsedAll = document.querySelectorAll('#faq button[aria-expanded="true"]').length;
      return { expandedAll, collapseLabel, collapsedAll };
    })()`);
    assert(test8.expandedAll === 8 && test8.collapseLabel === 'Collapse all FAQs' && test8.collapsedAll === 0, `Test 8 failed: ${JSON.stringify(test8)}`);
    console.log('[TEST 8] FAQ View all (8/8) & Collapse all (0/8) OK');

    // Test 9: Footer newsletter validation
    const test9 = await cdp.eval(`(async () => {
      const form = document.querySelector('#footer form');
      const input = form?.querySelector('input[aria-label="Email address"]');
      const submitBtn = form?.querySelector('button[type="submit"]');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;

      setter.call(input, 'bad-email');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      submitBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const invalidMsg = document.querySelector('#footer [role="status"]')?.textContent?.trim() || '';

      setter.call(input, 'researcher@example.com');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      submitBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const validMsg = document.querySelector('#footer [role="status"]')?.textContent?.trim() || '';

      return { invalidMsg, validMsg };
    })()`);
    assert(test9.invalidMsg.toLowerCase().includes('valid email') && test9.validMsg.includes('Subscribed researcher@example.com'), `Test 9 failed: ${JSON.stringify(test9)}`);
    console.log('[TEST 9] Footer newsletter invalid error & valid confirmation OK');

    // Test 10: ContactModal (Support & Contact form) validation, submit & close
    const test10 = await cdp.eval(`(async () => {
      const contactLink = Array.from(document.querySelectorAll('header a')).find(a => a.textContent?.trim() === 'Contact');
      contactLink?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const modal = document.querySelector('[role="dialog"][aria-label$="Support & Contact"]');
      const submitBtn = modal?.querySelector('form button[type="submit"]');
      submitBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const emptyError = modal?.querySelector('[role="alert"]')?.textContent?.trim() || '';

      const nameInput = modal?.querySelector('input[placeholder="Dr. Alex Morgan"]');
      const emailInput = modal?.querySelector('input[type="email"]');
      const msgArea = modal?.querySelector('textarea');
      const inputSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      const areaSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;

      inputSetter.call(nameInput, 'Dr. Alex Morgan');
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));
      inputSetter.call(emailInput, 'alex@lab.ca');
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      areaSetter.call(msgArea, 'Requesting COA lot details for order YB-1042.');
      msgArea.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

      submitBtn?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const confirmText = modal?.textContent || '';

      modal?.querySelector('button[aria-label="Close support and contact modal"]')?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

      const footerContact = Array.from(document.querySelectorAll('#footer a')).find(a => a.textContent?.trim() === 'Contact');
      footerContact?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const reopenedFromFooter = Boolean(document.querySelector('[role="dialog"][aria-label$="Support & Contact"]'));
      document.querySelector('button[aria-label="Close support and contact modal"]')?.click();
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

      return {
        opened: Boolean(modal),
        hasEmptyError: emptyError.toLowerCase().includes('full name'),
        hasTicket: confirmText.includes('SUP-') && confirmText.includes('alex@lab.ca'),
        reopenedFromFooter,
        closed: !document.querySelector('[role="dialog"][aria-label$="Support & Contact"]'),
      };
    })()`);
    assert(test10.opened && test10.hasEmptyError && test10.hasTicket && test10.reopenedFromFooter && test10.closed, `Test 10 failed: ${JSON.stringify(test10)}`);
    console.log('[TEST 10] ContactModal (Support & Contact form) validation, submit, Footer trigger & close OK');

    assert(consoleErrors.length === 0, `Console errors detected: ${consoleErrors.join('; ')}`);
    assert(pageExceptions.length === 0, `Page exceptions detected: ${pageExceptions.join('; ')}`);
    console.log('[RUNTIME] 0 console errors, 0 uncaught exceptions');

    await sleep(50);
  } finally {
    if (cdp) cdp.close();
    if (chromeProc?.pid) killProcessTree(chromeProc.pid);
    if (previewProc?.pid) killProcessTree(previewProc.pid);
    try {
      fs.rmSync(tempProfileDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup lock on Windows
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
