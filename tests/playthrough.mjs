// Plays the whole demo in headless Chromium and saves screenshots.
// Usage: npm run build && npm test   (serves dist/ with `vite preview`)
import { createRequire } from 'node:module';
// Playwright may be installed globally (CI images) or locally; require() finds either.
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const PORT = 4179;
const out = new URL('./screens/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let failed = false;
const errors = [];
try {
  await wait(2500);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`http://localhost:${PORT}/`);
  await page.waitForFunction(() => window.__unclaimed?.buttons().length > 0);
  await page.screenshot({ path: `${out}00-title.png` });

  const press = async (label) => {
    const ok = await page.evaluate((l) => window.__unclaimed.press(l), label);
    if (!ok) throw new Error(`No button "${label}". Visible: ${await page.evaluate(() => window.__unclaimed.buttons().join(' | '))}`);
    await wait(150);
  };
  const buttons = () => page.evaluate(() => window.__unclaimed.buttons());

  await press('Start your shift');
  // Alternate choices so both outcomes get exercised across claimants.
  const plan = [true, false, true, false, true];
  for (let i = 0; i < plan.length; i++) {
    let b = await buttons();
    if (b.includes('Back to the window')) {
      await wait(800);
      await page.screenshot({ path: `${out}${i}-interlude.png` });
      await press('Back to the window');
    }
    while ((b = await buttons()).some((x) => x.startsWith('Inspect the item'))) {
      await press(b.find((x) => x.startsWith('Inspect the item')));
    }
    for (const q of (await buttons()).filter((x) => !['Hand it over', 'Refuse', 'Sound on', 'Sound off'].includes(x))) {
      await press(q);
    }
    await wait(500);
    await page.screenshot({ path: `${out}${i + 1}-claimant.png` });
    await press(plan[i] ? 'Hand it over' : 'Refuse');
    await wait(1000);
    await page.screenshot({ path: `${out}${i + 1}-outcome.png` });
    await press(i === plan.length - 1 ? 'End shift' : 'Next');
  }
  await wait(500);
  await page.screenshot({ path: `${out}9-report.png` });
  const scene = await page.evaluate(() => window.__unclaimed.scene());
  if (!scene.includes('report')) throw new Error(`Expected report scene, got ${scene}`);
  await press('Play again');
  if (!(await page.evaluate(() => window.__unclaimed.scene())).includes('desk')) throw new Error('Play again failed');
  await browser.close();
} catch (e) {
  failed = true;
  console.error(e);
} finally {
  server.kill();
}
if (errors.length) {
  failed = true;
  console.error('Browser errors:\n' + errors.join('\n'));
}
console.log(failed ? 'PLAYTHROUGH FAILED' : `PLAYTHROUGH PASSED (screens in ${out})`);
process.exit(failed ? 1 : 0);
