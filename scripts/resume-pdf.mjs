// Exports http://localhost:4321/resume to public/resume.pdf using headless Edge or Chrome.
// The dev server must be running (npm run dev).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const url = process.argv[2] ?? 'http://localhost:4321/resume';
const out = resolve('public', 'resume.pdf');

const candidates = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error('No Edge/Chrome found. Open /resume and use Print -> Save as PDF instead.');
  process.exit(1);
}

execFileSync(
  browser,
  ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=15000', `--print-to-pdf=${out}`, url],
  { stdio: 'ignore' },
);
console.log(`Wrote ${out}`);
