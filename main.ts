import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// CSV field count: commas outside quotes split fields; "" inside quotes is one literal quote.
const dir = (process.env.MAKEFUN_INPUT_DIR || '/input') + '/';
const outDir = (process.env.MAKEFUN_OUTPUT_DIR || '/output') + '/';
const name = readdirSync(dir)[0];
const data = readFileSync(dir + name, 'utf8');
const out: string[] = [];
for (const line of data.split('\n').slice(0, -1)) {
  let n = 1;
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line.charCodeAt(i);
    if (c === 34) {
      if (q && line.charCodeAt(i + 1) === 34) i++;
      else q = !q;
    } else if (c === 44 && !q) n++;
  }
  out.push(String(n));
}
writeFileSync(outDir + name.slice(0, -2) + 'out', out.join('\n') + '\n');
