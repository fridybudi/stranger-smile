// stranger-smile: one warm sentence meant to make a complete stranger smile.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sentence =
  'Somewhere today, a stranger is still smiling about a tiny kindness you already forgot you did — so yes, it counted.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${sentence}\n`, 'utf8');
console.log(`stranger-smile: entry.txt written (${sentence.length}/280 characters)`);
