#!/usr/bin/env node
// Takes screenshots of site pages in dark mode, light mode and at phone
// width, so a person or an agent can look at a diagram before merging.
// See /contributing/diagrams/.
//
// Usage: node scripts/screenshot-page.mjs /concepts/architecture/ [/other/page/ ...]
//
// Uses a running dev or preview server at AQH_URL (default
// http://localhost:4321). If none answers, it builds the site and starts a
// preview server for the run. Needs Playwright with Chromium:
//   npm install --no-save playwright && npx playwright install chromium

import { mkdirSync, readFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'site', 'screenshots');
const pages = process.argv.slice(2);
if (!pages.length) {
  console.error('Usage: node scripts/screenshot-page.mjs /concepts/architecture/ [...]');
  process.exit(2);
}

let playwright;
try {
  playwright = await import('playwright');
} catch {
  try {
    playwright = createRequire(import.meta.url)('playwright');
  } catch {
    console.error('Playwright is not installed. Run: npm install --no-save playwright && npx playwright install chromium');
    process.exit(2);
  }
}

const { homepage } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const base = new URL(homepage).pathname.replace(/\/$/, '');
const server = process.env.AQH_URL ?? 'http://localhost:4321';

const up = async () => {
  try {
    return (await fetch(`${server}${base}/`)).ok;
  } catch {
    return false;
  }
};

let preview;
if (!(await up())) {
  console.log('No server running; building the site and starting a preview.');
  if (spawnSync('npm', ['--prefix', 'site', 'run', 'build'], { stdio: 'inherit' }).status !== 0) process.exit(1);
  // Its own process group, so stopping it also stops the server npx starts.
  preview = spawn('npx', ['astro', 'preview', '--port', new URL(server).port || '4321'], {
    cwd: join(root, 'site'),
    stdio: 'ignore',
    detached: true,
  });
  for (let i = 0; i < 40 && !(await up()); i++) await new Promise((r) => setTimeout(r, 250));
}

mkdirSync(out, { recursive: true });
const views = [
  { name: 'dark', theme: 'dark', viewport: { width: 1280, height: 900 } },
  { name: 'light', theme: 'light', viewport: { width: 1280, height: 900 } },
  { name: 'phone', theme: 'dark', viewport: { width: 390, height: 844 } },
];
let browser;
let failed = false;
try {
  // Launched inside the try, so the preview server stops even if this fails.
  browser = await playwright.chromium.launch();
  for (const path of pages) {
    const slug = path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
    for (const view of views) {
      const context = await browser.newContext({ viewport: view.viewport });
      await context.addInitScript((t) => localStorage.setItem('starlight-theme', t), view.theme);
      const page = await context.newPage();
      const response = await page.goto(`${server}${base}${path}`);
      // goto resolves on a 404 too; never save an error page as a screenshot.
      if (!response || !response.ok()) {
        console.error(`${path}: HTTP ${response?.status() ?? 'no response'}; is the path right?`);
        failed = true;
        await context.close();
        break;
      }
      const diagrams = await page.$$('svg[role="img"][aria-label]');
      if (diagrams.length) {
        for (const [i, el] of diagrams.entries()) {
          const file = join(out, `${slug}-${i + 1}-${view.name}.png`);
          // An element screenshot captures the whole diagram, even when it is
          // taller than the viewport.
          await el.screenshot({ path: file });
          console.log(file);
        }
      } else {
        const file = join(out, `${slug}-1-${view.name}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log(file);
      }
      await context.close();
    }
  }
} finally {
  await browser?.close();
  if (preview) {
    try {
      process.kill(-preview.pid);
    } catch {
      preview.kill();
    }
  }
}
process.exit(failed ? 1 : 0);
