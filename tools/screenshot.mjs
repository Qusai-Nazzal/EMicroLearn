import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { startServer } from './serve.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'screenshots');

const SHOTS = [
  { name: 'styleguide-en-desktop', path: '/en/styleguide.html', width: 1440, height: 900, fullPage: true },
  { name: 'styleguide-ar-desktop', path: '/ar/styleguide.html', width: 1440, height: 900, fullPage: true },
  { name: 'styleguide-en-mobile', path: '/en/styleguide.html', width: 390, height: 844, mobile: true, fullPage: true },
  { name: 'styleguide-ar-mobile', path: '/ar/styleguide.html', width: 390, height: 844, mobile: true, fullPage: true },
  { name: 'home-en-desktop', path: '/en/index.html', width: 1440, height: 900, fullPage: true },
  { name: 'home-ar-desktop', path: '/ar/index.html', width: 1440, height: 900, fullPage: true },
  { name: 'header-en-desktop', path: '/en/styleguide.html', width: 1440, height: 900, fullPage: false },
  { name: 'header-ar-desktop', path: '/ar/styleguide.html', width: 1440, height: 900, fullPage: false },
  { name: 'mobile-menu-en', path: '/en/index.html', width: 390, height: 844, mobile: true, fullPage: false, action: 'mobile-menu' },
  { name: 'mobile-menu-ar', path: '/ar/index.html', width: 390, height: 844, mobile: true, fullPage: false, action: 'mobile-menu' },
];

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  const found = candidates.find((candidate) => fs.existsSync(candidate));
  if (!found) {
    throw new Error(
      'No Chrome or Edge executable found. Set CHROME_PATH to a Chromium browser.',
    );
  }
  return found;
}

function ensureBuild() {
  const required = path.join(DIST, 'en', 'styleguide.html');
  if (fs.existsSync(required)) return;
  console.log('Build output not found — running build…');
  const result = spawnSync(
    process.execPath,
    [path.join(ROOT, 'tools', 'build.mjs')],
    { cwd: ROOT, stdio: 'inherit' },
  );
  if (result.status !== 0) throw new Error('Build failed.');
}

const errors = [];
const warnings = [];

async function capture(browser, baseUrl, shot) {
  const page = await browser.newPage();
  const label = shot.name;

  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(`[${label}] console: ${message.text()}`);
    } else if (message.type() === 'warning') {
      warnings.push(`[${label}] console: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => {
    errors.push(`[${label}] pageerror: ${error.message}`);
  });
  page.on('requestfailed', (request) => {
    errors.push(
      `[${label}] requestfailed: ${request.url()} — ${request.failure()?.errorText || 'unknown'}`,
    );
  });

  await page.setViewport({
    width: shot.width,
    height: shot.height,
    deviceScaleFactor: 1,
    isMobile: Boolean(shot.mobile),
    hasTouch: Boolean(shot.mobile),
  });

  const response = await page.goto(`${baseUrl}${shot.path}`, {
    waitUntil: 'networkidle0',
    timeout: 45000,
  });
  if (!response || !response.ok()) {
    errors.push(
      `[${label}] HTTP ${response ? response.status() : 'no response'} for ${shot.path}`,
    );
  }

  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  if (shot.action === 'mobile-menu') {
    await page.click('[data-mobile-toggle]');
    await page.waitForFunction(() => {
      const menu = document.querySelector('[data-mobile-menu]');
      return menu && !menu.classList.contains('hidden');
    });
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  const file = path.join(OUT, `${shot.name}.png`);
  await page.screenshot({ path: file, fullPage: Boolean(shot.fullPage) });
  await page.close();
  console.log(`Saved ${path.relative(ROOT, file)}`);
}

async function main() {
  ensureBuild();
  fs.mkdirSync(OUT, { recursive: true });

  const executablePath = findBrowser();
  console.log(`Using browser: ${executablePath}`);

  const { server, url } = await startServer({ dir: DIST, port: 0, quiet: true });
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
    ],
  });

  try {
    for (const shot of SHOTS) {
      await capture(browser, url, shot);
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  const report = ['Console / page error report', '===========================', ''];
  if (errors.length === 0) {
    report.push('No console errors, page errors or failed requests.');
  } else {
    report.push(`Errors (${errors.length}):`);
    errors.forEach((error) => report.push(`- ${error}`));
  }
  if (warnings.length) {
    report.push('', `Warnings (${warnings.length}):`);
    warnings.forEach((warning) => report.push(`- ${warning}`));
  }
  fs.writeFileSync(path.join(OUT, 'console-report.txt'), `${report.join('\n')}\n`);

  console.log(`\nSaved ${SHOTS.length} screenshots to ${path.relative(ROOT, OUT)}/`);
  console.log(`Report: ${path.relative(ROOT, path.join(OUT, 'console-report.txt'))}`);
  if (errors.length) {
    console.error(`\n${errors.length} error(s) detected:`);
    errors.forEach((error) => console.error(`- ${error}`));
    process.exitCode = 1;
  } else {
    console.log('Console check: no errors.');
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
