import { writeFile } from 'node:fs/promises';
import { chromium, type Browser, type Page } from 'playwright';

type SectionCopy = {
  lines: string[];
  headings: string[];
  labels: string[];
  imageDescriptions: string[];
};

type PageCopy = {
  title: string;
  description: string;
  sections: Record<string, SectionCopy>;
};

type SiteCopy = {
  shared: Record<string, SectionCopy>;
  pages: Record<string, PageCopy>;
  interactive: Record<string, SectionCopy>;
};

const homeSections = [
  'hero', 'trust', 'servicesIntro', 'laundry', 'homeCleaning', 'workspaces',
  'pestControl', 'upholstery', 'postConstruction', 'wardrobe', 'howItWorks',
  'beforeAfter', 'pricing', 'app', 'business', 'coverage', 'booking',
];
const missingPath = '/content-audit-page-not-found';
const contentFile = new URL('../content/legacy.ts', import.meta.url);

async function readPage(page: Page, selector: string, sectionNames: string[] = []): Promise<PageCopy> {
  return page.evaluate(({ selector, sectionNames }) => {
    const ignoredTags = new Set(['CANVAS', 'LINK', 'NOSCRIPT', 'SCRIPT', 'STYLE', 'TEMPLATE']);
    const blockTags = new Set(['A', 'BUTTON', 'LABEL', 'LI', 'OPTION', 'P', 'SELECT', 'SUMMARY']);
    const heading = /^H[1-6]$/;

    function extract(root: Element) {
      const copy: SectionCopy = { lines: [], headings: [], labels: [], imageDescriptions: [] };
      let buffer = '';
      function flush() {
        if (buffer.trim()) copy.lines.push(buffer.trim());
        buffer = '';
      }

      function visit(node: Node) {
        if (node.nodeType === Node.TEXT_NODE) {
          buffer += node.textContent ?? '';
          return;
        }
        if (!(node instanceof HTMLElement) || ignoredTags.has(node.tagName)) return;
        const style = getComputedStyle(node);
        if (style.display === 'none' || style.visibility === 'hidden') return;
        if (node.tagName === 'BR') {
          buffer += '\n';
          return;
        }
        const isHeading = heading.test(node.tagName);
        const block = isHeading || blockTags.has(node.tagName) || !style.display.startsWith('inline');
        if (block) flush();
        if (isHeading && node.textContent?.trim()) copy.headings.push(node.textContent.trim());
        for (const attribute of ['aria-label', 'placeholder', 'title']) {
          const value = node.getAttribute(attribute);
          if (value?.trim()) copy.labels.push(value);
        }
        if (node instanceof HTMLImageElement && node.alt) copy.imageDescriptions.push(node.alt);
        for (const child of node.childNodes) visit(child);
        if (block) flush();
      }

      visit(root);
      flush();
      return copy;
    }

    const roots = [...document.querySelectorAll(selector)].filter(node => !ignoredTags.has(node.tagName));
    if (!roots.length) throw new Error(`Missing content scope ${selector}`);
    const sections = Object.fromEntries(roots.map((node, index) => {
      const key = sectionNames[index] ?? (node.id || `section${index + 1}`);
      return [key, extract(node)];
    }));

    return {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
      sections,
    };
  }, { selector, sectionNames });
}

async function readScope(page: Page, selector: string): Promise<SectionCopy> {
  const { sections } = await readPage(page, selector);
  return {
    lines: Object.values(sections).flatMap(section => section.lines),
    headings: Object.values(sections).flatMap(section => section.headings),
    labels: Object.values(sections).flatMap(section => section.labels),
    imageDescriptions: Object.values(sections).flatMap(section => section.imageDescriptions),
  };
}

async function openPage(page: Page, origin: string, path: string) {
  const response = await page.goto(new URL(path, origin).href, { waitUntil: 'load' });
  const expected = path === missingPath ? 404 : 200;
  if (response?.status() !== expected) throw new Error(`${origin}${path} returned ${response?.status()}. Expected ${expected}.`);
}

async function publishedPages(browser: Browser, origin: string) {
  const context = await browser.newContext();
  try {
    const response = await context.request.get(new URL('/sitemap.xml', origin).href);
    if (!response.ok()) throw new Error(`Sitemap returned ${response.status()} for ${origin}`);
    const xml = await response.text();
    const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
    if (!routes.includes('/')) throw new Error(`Homepage is missing from the sitemap for ${origin}`);
    return [...new Set(routes), missingPath];
  } finally {
    await context.close();
  }
}

async function selectVariant(page: Page, scope: string, name: string) {
  await page.locator(scope).getByRole('button', { name, exact: true }).click();
  await page.locator(scope).getByRole('button', { name, exact: true, pressed: true }).waitFor();
}

async function captureDraft(page: Page, scope: string, snapshot: SiteCopy) {
  const form = page.locator(scope);
  await form.getByRole('button', { name: 'Continue to WhatsApp' }).click();
  await form.locator('.field-error').first().waitFor();
  snapshot.interactive.bookingValidation = await readScope(page, `${scope} .field-error`);

  await form.getByLabel('Full name').fill('Content Audit');
  await form.getByLabel('Phone number').fill('invalid phone');
  await form.locator('select[name="service"]').selectOption('laundry');
  await form.getByLabel('Service or pickup address').fill('Sample address');
  await form.getByLabel('Preferred date').fill('2000-01-01');
  await form.getByLabel('Notes').fill('a'.repeat(601));
  await form.getByRole('button', { name: 'Continue to WhatsApp' }).click();
  await form.getByText('Choose today or a future date.', { exact: true }).waitFor();
  snapshot.interactive.bookingInvalidDetails = await readScope(page, `${scope} .field-error`);

  await form.getByLabel('Phone number').fill('08000000000');
  await form.getByLabel('Notes').clear();
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  await form.getByLabel('Preferred date').fill(tomorrow);
  await form.getByRole('button', { name: 'Continue to WhatsApp' }).click();
  await form.getByRole('status').waitFor();
  snapshot.interactive.bookingDraft = await readScope(page, `${scope} .form-ready`);
}

async function captureSite(browser: Browser, origin: string, paths: string[]): Promise<SiteCopy> {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  // Audit only this site's content. Block messages, analytics and third-party embeds.
  await context.addInitScript(() => { window.open = () => null; });
  await context.route('**/*', route => {
    const request = route.request();
    const url = new URL(request.url());
    return url.origin === origin && ['GET', 'HEAD'].includes(request.method()) ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12_000);
  const snapshot: SiteCopy = { shared: {}, pages: {}, interactive: {} };

  try {
    for (const path of paths) {
      await openPage(page, origin, path);
      await page.locator('main details').evaluateAll(details => details.forEach(item => item.setAttribute('open', '')));
      snapshot.pages[path === missingPath ? '/404' : path] = await readPage(page, 'main > *', path === '/' ? homeSections : []);

      if (path === '/') {
        snapshot.shared.header = await readScope(page, 'body > header');
        snapshot.shared.footer = await readScope(page, 'body > footer');
        snapshot.shared.shortcuts = await readScope(page, 'body > a');

        for (const name of ['Laundry', 'Office', 'Fumigation', 'Home']) {
          await selectVariant(page, '.variant-switch', name);
          snapshot.interactive[`hero/${name}`] = await readScope(page, '.hero');
        }
        await page.locator('.motion-button').click();
        await page.getByRole('button', { name: 'Play motion', exact: true }).waitFor();
        snapshot.interactive.heroPaused = await readScope(page, '.motion-button');
        await page.locator('.motion-button').click();

        for (const name of ['Marble floor', 'Linen', 'Kitchen']) {
          await selectVariant(page, '.compare .surface-picker', name);
          snapshot.interactive[`comparison/${name}`] = await readScope(page, '.compare');
        }

        await page.locator('#book').scrollIntoViewIfNeeded();
        await page.locator('#book form').waitFor();
        snapshot.interactive.homeBooking = await readScope(page, '#book');
      }

      if (path === '/services/laundry') {
        for (const name of ['White shirt', 'Jackets', 'Native attire', 'Towels & bedding', 'Everyday wear']) {
          await selectVariant(page, '.garment-section', name);
          snapshot.interactive[`garment/${name}`] = await readScope(page, '.garment-section');
        }
      }

      if (path === '/faq') {
        await page.getByLabel('Search questions').fill('content-audit-no-matching-question');
        await page.locator('main [role="status"]').waitFor();
        snapshot.interactive.faqNoResults = await readScope(page, 'main [role="status"]');
      }

      if (path === '/book') await captureDraft(page, 'main form', snapshot);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await openPage(page, origin, '/');
    snapshot.shared.mobileHeaderClosed = await readScope(page, 'body > header');
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
    await page.getByRole('navigation', { name: 'Mobile navigation' }).waitFor();
    snapshot.shared.mobileHeader = await readScope(page, 'body > header');
    snapshot.shared.mobileShortcuts = await readScope(page, 'body > a');
    return snapshot;
  } finally {
    await context.close();
  }
}

function compareSite(legacy: SiteCopy, candidate: SiteCopy, strict: boolean, comparison: string) {
  const missing: string[] = [];
  let total = 0;
  const normalize = (text: string) => text.replace(/\s+/g, ' ').trim();

  function check(label: string, oldLines: string[], newLines: string[]) {
    const expected = oldLines.map(normalize).filter(Boolean);
    const remaining = newLines.map(normalize).filter(Boolean);
    total += expected.length;
    if (strict && JSON.stringify(expected) !== JSON.stringify(remaining)) {
      missing.push(`${label}: copy differs from the legacy snapshot`);
    }
    const stream = ` ${remaining.join(' ')} `;
    let offset = 0;
    for (const line of expected) {
      const entry = ` ${line} `;
      const next = stream.indexOf(entry, offset);
      if (next === -1) missing.push(`${label}: ${JSON.stringify(line)}`);
      else offset = next + entry.length - 1;
    }
  }

  for (const [route, copy] of Object.entries(legacy.pages)) {
    const baseline = Object.values(copy.sections);
    const current = candidate.pages[route];
    const observed = Object.values(current?.sections ?? {});
    check(route, baseline.flatMap(section => section.lines), observed.flatMap(section => section.lines));
    check(`${route} headings`, baseline.flatMap(section => section.headings), observed.flatMap(section => section.headings));
    check(`${route} labels`, baseline.flatMap(section => section.labels), observed.flatMap(section => section.labels));
    if (strict) {
      check(`${route} metadata`, [copy.title, copy.description], current ? [current.title, current.description] : []);
      check(`${route} image descriptions`, baseline.flatMap(section => section.imageDescriptions), observed.flatMap(section => section.imageDescriptions));
    }
  }

  for (const kind of ['shared', 'interactive'] as const) {
    for (const [name, copy] of Object.entries(legacy[kind])) {
      const current = candidate[kind][name];
      check(`${kind}/${name}`, copy.lines, current?.lines ?? []);
      check(`${kind}/${name} labels`, copy.labels, current?.labels ?? []);
    }
  }

  if (missing.length) throw new Error(`Content audit failed (${missing.length} changes):\n${missing.map(line => `- ${line}`).join('\n')}`);
  console.log(`OK — ${comparison}. ${total} original copy entries across ${Object.keys(legacy.pages).length} routes and ${Object.keys(legacy.interactive).length} interaction states.`);
}

async function main() {
  const args = process.argv.slice(2);
  const recording = args[0] === '--record';
  const strict = args.includes('--strict');
  const [baseline, target] = args.filter(arg => !arg.startsWith('--'));
  if (!baseline || !target) throw new Error('Usage: npm run content:audit -- <legacy-url> <candidate-url> [--strict]\nRecord: npm run content:audit -- --record <legacy-url> <commit-sha>');
  if (recording && !/^[a-f0-9]{40}$/.test(target)) throw new Error('Recording requires the full SHA of the frozen Git commit.');
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    args: ['--disable-webgl'],
  });
  try {
    const origin = new URL(baseline).origin;
    const paths = await publishedPages(browser, origin);
    const legacy = await captureSite(browser, origin, paths);
    if (recording) {
      if (Object.keys(legacy.pages['/'].sections).length !== homeSections.length) throw new Error('Homepage sections do not match the Stage 0 inventory.');
      const source = { legacyCommit: target, ...legacy };
      await writeFile(contentFile, `// Stage 0 copy from the frozen live site. Text is grouped in page order.\nexport const content = ${JSON.stringify(source, null, 2)} as const;\n`, { flag: 'wx' });
      console.log(`Recorded ${Object.keys(legacy.pages).length} routes and ${Object.keys(legacy.interactive).length} interactive states in content/legacy.ts.`);
      return;
    }
    const candidate = await captureSite(browser, new URL(target).origin, paths);
    const { content } = await import(contentFile.href) as { content: SiteCopy };
    compareSite(content, legacy, true, 'saved inventory matches the frozen branch');
    compareSite(legacy, candidate, strict, 'candidate matches the original copy');
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
