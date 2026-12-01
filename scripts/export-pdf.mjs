// Export the /print route to an A4 PDF for job applications.
// Needs `npm run build && npm run preview` running; uses an installed Chromium/Chrome headless binary.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';

const BASE = process.env.PREVIEW_URL ?? 'http://localhost:4173';
const OUT = process.env.PDF_OUT ?? 'public/portfolio.pdf';

const CANDIDATE_BROWSERS = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);

const CHROME = CANDIDATE_BROWSERS.find((p) => existsSync(p));
if (!CHROME) {
  console.error(
    'Could not find Chrome/Chromium. Set CHROME_PATH=/path/to/chrome and re-run `npm run pdf`.',
  );
  process.exit(1);
}

execFileSync(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--run-all-compositor-stages-before-draw',
    // Give React time to mount and every screenshot time to load.
    '--virtual-time-budget=15000',
    `--print-to-pdf=${OUT}`,
    // ?noprint skips the in-page window.print() so headless Chrome isn't blocked by it.
    `${BASE}/print?noprint`,
  ],
  { stdio: 'inherit' },
);

console.log(`wrote ${OUT} (${Math.round(statSync(OUT).size / 1024)} KB)`);
