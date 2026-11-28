// Zero-dependency sanity checks. Run: node scripts/check.mjs
import { readFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (p) => readFile(join(root, p), 'utf8');
let failed = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed += 1;
};

const src = await read('app/src/main.jsx');
for (const page of ['index.html', 'app/index.html']) {
  const html = await read(page);
  check(`${page}: Content-Security-Policy meta present`, /http-equiv="Content-Security-Policy"/.test(html));
  check(`${page}: no http:// resources`, !/(src|href)="http:\/\//i.test(html));
  check(`${page}: no inline script`, !/<script(?![^>]*\bsrc=)/i.test(html));
}
check('main.jsx: no dangerouslySetInnerHTML / eval / innerHTML', !/dangerouslySetInnerHTML|\beval\(|innerHTML/.test(src));
check('main.jsx: no localStorage/sessionStorage/fetch', !/localStorage|sessionStorage|\bfetch\(/.test(src));
check('main.jsx: no http:// links', !/'http:\/\//.test(src));
const blank = src.match(/<a [^>]*target="_blank"[^>]*>/g) || [];
check(`main.jsx: all ${blank.length} target=_blank links have rel="noopener noreferrer"`,
  blank.every((a) => /rel="noopener noreferrer"/.test(a)));
check('main.jsx: no key/token-like literals',
  !/(api[_-]?key|secret|token|password)\s*[:=]\s*['"][^'"]{8,}/i.test(src));
for (const f of ['assets/files/Mohmad-Azhar-Teli-Resume.pdf', 'assets/files/Mohmad-Azhar-Teli-Profile.pdf', 'assets/img/azhar.jpeg']) {
  try { await access(join(root, f)); check(`published file exists: ${f}`, true); }
  catch { check(`published file exists: ${f}`, false); }
}
process.exit(failed ? 1 : 0);
