import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((f) => f.endsWith('.in'));
const raw = readFileSync(inDir + '/' + name, 'latin1');
const table = new Uint8Array(256);
for (let c = 48; c <= 57; c++) table[c] = 3;
for (let c = 65; c <= 90; c++) table[c] = 7;
for (let c = 97; c <= 122; c++) table[c] = 7;
table[37] = table[43] = table[95] = 1;
table[45] = table[46] = 3;
const keyed = raw.replace(/(?:sk|pk|mfk)_[-\w]{12,}/g, '[KEY]');
let pos = 0;
let at = keyed.indexOf('@');
let mailed = '';
while (at >= 0) {
  let start = at;
  while (start > pos && (table[keyed.charCodeAt(start - 1)] & 1)) start--;
  let end = -1;
  if (start < at) {
    let dot = -1;
    for (let i = at + 1; i < keyed.length; i++) {
      const code = keyed.charCodeAt(i);
      if (!(table[code] & 2)) break;
      if (code === 46 && i > at + 1 && (table[keyed.charCodeAt(i + 1)] & 4) && (table[keyed.charCodeAt(i + 2)] & 4)) dot = i;
    }
    if (dot >= 0) {
      end = dot + 1;
      while (table[keyed.charCodeAt(end)] & 4) end++;
    }
  }
  if (end > 0) {
    mailed += keyed.slice(pos, start) + '[EMAIL]';
    pos = end;
    at = keyed.indexOf('@', pos);
  } else {
    at = keyed.indexOf('@', at + 1);
  }
}
mailed += keyed.slice(pos);
const clean = mailed.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', clean, 'latin1');
