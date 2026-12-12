// Zoekt losse waarden (#kleuren, px, rem) buiten src/styles/tokens.css.
// Gebruik: npm run check:tokens
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const skip = new Set(['tokens.css']);
const hits = [];
function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (skip.has(f) || !/\.(astro|css)$/.test(f)) continue;
    const css = [...readFileSync(p, 'utf8').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n') || (f.endsWith('.css') ? readFileSync(p, 'utf8') : '');
    css.split('\n').forEach((line, i) => {
      const clean = line.replace(/\/\*.*?\*\//g, '');
      if (/#[0-9a-fA-F]{3,8}\b|\d+(\.\d+)?(px|rem)\b/.test(clean)) hits.push(`${p}:${i + 1}  ${clean.trim()}`);
    });
  }
}
walk('src');
if (hits.length) { console.log(`${hits.length} losse waarde(n) gevonden:\n` + hits.join('\n')); process.exit(1); }
console.log('Geen losse waarden gevonden buiten tokens.css.');
