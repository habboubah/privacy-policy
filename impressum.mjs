// Puts the link to the Impressum at the end of every page that has none. Run it after a page was copied here from an app: node impressum.mjs
// `node impressum.mjs --check` only names the pages without the link.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const URL = 'https://habboubah.github.io/privacy-policy/impressum/', check = process.argv.includes('--check');
const files = execFileSync('git', ['ls-files', '*.html'], { encoding: 'utf8' }).trim().split('\n').filter((f) => f !== 'impressum/index.html');
let missing = 0;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8'), at = s.lastIndexOf('</body>');
  if (s.includes(URL)) continue;
  missing++;
  if (at < 0) { console.error(`${f}: no </body>, add the link by hand`); process.exitCode = 1; continue; }
  if (check) { console.log(f); process.exitCode = 1; continue; }
  fs.writeFileSync(f, `${s.slice(0, at)}<p dir="ltr" style="text-align:center;margin:2rem 1rem;font-size:.9rem"><a style="color:inherit" href="${URL}">Impressum</a></p>\n${s.slice(at)}`);
}
console.log(`${files.length} pages, ${missing} without the link${check ? '' : ' before, now all have it'}.`);
