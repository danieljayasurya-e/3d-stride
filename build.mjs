// Inlines fonts/*.woff2 as base64 data URIs: index.src.html -> index.html (single standalone file).
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync(new URL('./index.src.html', import.meta.url), 'utf8');
let count = 0;
const out = src.replace(/url\("fonts\/([\w-]+\.woff2)"\)/g, (_, file) => {
  count++;
  const b64 = readFileSync(new URL(`./fonts/${file}`, import.meta.url)).toString('base64');
  return `url("data:font/woff2;base64,${b64}")`;
});
if (count !== 5) throw new Error(`expected 5 font faces, inlined ${count}`);
writeFileSync(new URL('./index.html', import.meta.url), out);
console.log(`index.html written, ${count} fonts inlined, ${(out.length / 1024).toFixed(0)} KB`);
