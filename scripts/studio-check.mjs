/** Headless Playwright verification for Remotion Studio without touching the owner's Chrome. */
import {chromium} from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const id = process.argv[2] || 'qf4';
const frames = (process.argv[3] || '0,150,478').split(',').map((n) => Number(n.trim())).filter(Number.isFinite);
const outDir = path.resolve(process.argv[4] || 'out/studio-check');
fs.mkdirSync(outDir, {recursive: true});

const chromePath =
  process.env.CHROME_PATH ||
  ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'].find((p) =>
    fs.existsSync(p),
  );

const browser = await chromium.launch({
  ...(chromePath ? {executablePath: chromePath} : {}),
  headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox'],
});

try {
  const page = await browser.newPage({viewport: {width: 1920, height: 1080}});
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto(`http://localhost:3000/${id}`, {waitUntil: 'domcontentloaded', timeout: 30000});
  for (const frame of frames) {
    await page.evaluate(({compId, f}) => {
      const prev = JSON.parse(localStorage.getItem('remotion.time-all') || '{}');
      prev[compId] = f;
      localStorage.setItem('remotion.time-all', JSON.stringify(prev));
    }, {compId: id, f: frame});
    await page.reload({waitUntil: 'domcontentloaded', timeout: 30000});
    await page.waitForSelector('[data-scene-id]', {timeout: 20000});
    await page.waitForTimeout(450);

    const shotPath = path.join(outDir, `${id}_frame_${frame}.png`);
    await page.screenshot({path: shotPath});
    const info = await page.evaluate(() => ({
      scale: document.querySelector('[data-camera-scale]')?.getAttribute('data-camera-scale') ?? null,
      sceneId: document.querySelector('[data-scene-id]')?.getAttribute('data-scene-id') ?? null,
    }));
    console.log(`frame=${frame} scene=${info.sceneId} scale=${info.scale} -> ${shotPath}`);
  }
  console.log(`Console errors: ${errors.length}`);
  for (const e of errors) console.log('ERR:', e);
  if (errors.length > 0) process.exitCode = 1;
} finally {
  await browser.close();
}
